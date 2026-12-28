const fecha = "31/01/2026";
const registrosCredito = [
    {
        codigo: "01",
        total: 459672456.83
    },
    {
        codigo: "02",
        total: 250315152.41
    },
    {
        codigo: "03",
        total: 105039371.74
    },
    {
        codigo: "04",
        total: 27934156.84
    },
    {
        codigo: "05",
        total: 43554684.56
    },
    {
        codigo: "06",
        total: 94636044
    },
    {
        codigo: "07",
        total: 50634327.6
    },
    {
        codigo: "08",
        total: 93772506.34
    },
    {
        codigo: "09",
        total: 41958767.36
    },
    {
        codigo: "10",
        total: 34192716.72
    },
    {
        codigo: "11",
        total: 28575628.66
    },
    {
        codigo: "12",
        total: 81046813.91
    },
    {
        codigo: "13",
        total: 12731385.43
    },
    {
        codigo: "14",
        total: 5433755.43
    },
    {
        codigo: "15",
        total: 4651578.6
    },
]
const registrosVencidos = [
    {
        codigo: "01",
        total: 26142134.71
    },
    {
        codigo: "02",
        total: 2951037.88
    },
    {
        codigo: "03",
        total: 868327.28
    },
    {
        codigo: "04",
        total: 811119.3
    },
    {
        codigo: "05",
        total: 661296.43
    },
    {
        codigo: "06",
        total: 665931.42
    },
    {
        codigo: "07",
        total: 2464665.65
    },
    {
        codigo: "08",
        total: 3945897.39
    },
    {
        codigo: "09",
        total: 562729.97
    },
    {
        codigo: "10",
        total: 530294.72
    },
    {
        codigo: "11",
        total: 1870323.77
    },
    {
        codigo: "12",
        total: 3976989.95
    },
    {
        codigo: "13",
        total: 2271714.5
    },
    {
        codigo: "14",
        total: 0
    },
]
const registroCaptacion = [
    {
        codigo: "1",
        total: 542720793.73,
    },
    {
        codigo: "2",
        total: 367561164.72,
    },
    {
        codigo: "3",
        total: 161028175.71,
    },
    {
        codigo: "4",
        total: 48679359.15,
    },
    {
        codigo: "5",
        total: 50991674.1,
    },
    {
        codigo: "6",
        total: 34980970.6,
    },
    {
        codigo: "7",
        total: 64907427.38,
    },
    {
        codigo: "8",
        total: 32238504.22,
    },
    {
        codigo: "9",
        total: 31627692.16,
    },
    {
        codigo: "10",
        total: 30352363.65,
    },
    {
        codigo: "11",
        total: 42818608.51,
    },
    {
        codigo: "12",
        total: 23539787.6,
    },
    {
        codigo: "13",
        total: 15853173.45,
    },
    {
        codigo: "14",
        total: 17733024.12,
    },
    {
        codigo: "15",
        total: 3035464.04,
    },
]
const registroSocio = [
    {
        codigo: "01",
        partes: 13177,
    },
    {
        codigo: "02",
        partes: 11137,
    },
    {
        codigo: "03",
        partes: 5229,
    },
    {
        codigo: "04",
        partes: 2516,
    },
    {
        codigo: "05",
        partes: 2364,
    },
    {
        codigo: "06",
        partes: 5417,
    },
    {
        codigo: "07",
        partes: 3225,
    },
    {
        codigo: "08",
        partes: 6457,
    },
    {
        codigo: "09",
        partes: 2314,
    },
    {
        codigo: "10",
        partes: 2207,
    },
    {
        codigo: "11",
        partes: 3175,
    },
    {
        codigo: "12",
        partes: 2447,
    },
    {
        codigo: "13",
        partes: 1186,
    },
    {
        codigo: "14",
        partes: 522,
    },
    {
        codigo: "15",
        partes: 252,
    },
]

module.exports = {
    registrosCredito,
    registrosVencidos,
    registroCaptacion,
    registroSocio,
};

//* Nombre
//* Grupo
//! Año pasado
//* Avances
//! Crecimiento
//* Meta mensual
//* 90%
//* Por cumplir

//TODO:
//Bono en tabla
//Tabla:
//||POR CUMPLIR||ESTADO||BONO||
//Socios anterior ? back
//Revisar vencido (NEGATIVO)