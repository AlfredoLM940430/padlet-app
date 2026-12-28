require('dotenv').config();
{/*//! SOLO EN RED COORPORATIVA */}
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
{/*//! SOLO EN RED COORPORATIVA */}

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const { dbConection } = require('./database/config');
const { startArchiveNoticesJob } = require('./jobs/archivedNotices');

const app = express();
const PORT = process.env.PORT || 4320;

const origins = (process.env.CORS_ORIGIN || '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

const corsOptions = {
    origin(origin, callback) {
        if (!origin || origins.includes(origin)) {
            return callback(null, true);
        }
        return callback(new Error('Origen no permitido por CORS'));
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
};

app.use(helmet());
app.use(compression());
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.static('public', {
    maxAge: process.env.NODE_ENV === 'production' ? '1d' : 0,
}));

app.get('/health', (_req, res) => {
    res.json({ ok: true, status: 'running' });
});

app.use('/api', require('./routes/auth'));
app.use('/api', require('./routes/colab'));
app.use('/api', require('./routes/admin'));
app.use('/api', require('./routes/notices'));
app.use('/api', require('./routes/meta-credito'));
app.use('/api', require('./routes/annual-goal'));

// Manejo de errores (devuelve JSON limpio si CORS falla)
app.use((err, _req, res, _next) => {
    const status = err.message === 'Origen no permitido por CORS' ? 403 : (err.status || 500);
    res.status(status).json({
        ok: false,
        message: err.message || 'Error interno del servidor',
    });
});

process.on('unhandledRejection', (err) => {
    console.error('Unhandled Rejection:', err);
});

const iniciar = async () => {
    await dbConection();
    startArchiveNoticesJob();

    app.listen(PORT, () => {
        console.log(`Servidor corriendo en puerto ${PORT}`);
    });
};

iniciar().catch((err) => {
    console.error('Error al iniciar el servidor:', err);
    process.exit(1);
});