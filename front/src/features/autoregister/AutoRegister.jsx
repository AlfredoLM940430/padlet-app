import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { autoregisterApi } from "./api/autoregisterApi";
import { TextField } from "../../components/ui/TextField";
import { SelectField } from "../../components/ui/SelectField";
import Swal from "sweetalert2";

const initialFormData = {
    firstName: "",
    lastName: "",
    branch: "",
    area: "",
    email: "",
    password: "",
    userLevel: "",
};

export default function AutoRegister() {
const [formData, setFormData] = useState(initialFormData);
    const [errors, setErrors] = useState({});
    const [confirmPassword, setConfirmPassword] = useState('');

    const navigate = useNavigate();

    const { mutate: saveColab, isPending } = useMutation({
        mutationFn: autoregisterApi.newColab,
        onSuccess: async () => {
            const result = await Swal.fire({
                title: '¡Bienvenido!',
                text: 'Usuario creado correctamente.',
                icon: 'success',
                confirmButtonColor: '#1c1917',
                confirmButtonText: 'Ir al login',
            });

            if (result.isConfirmed) {
                setFormData(initialFormData);
                setConfirmPassword('');
                setErrors({});
                navigate('/login');
            }
        },
        onError: (error) => {
            console.error('Error al guardar el colaborador:', error);
            Swal.fire({
                title: 'Error',
                text: 'No se pudo completar el registro. Intenta de nuevo.',
                icon: 'error',
                confirmButtonColor: '#1c1917',
            });
        },
    });

    const updateField = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors[field];
                return newErrors;
            });
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.firstName?.trim()) newErrors.firstName = 'El nombre es obligatorio';
        if (!formData.lastName?.trim()) newErrors.lastName = 'El apellido es obligatorio';

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email?.trim()) {
            newErrors.email = 'El correo electrónico es obligatorio';
        } else if (!emailRegex.test(formData.email.trim())) {
            newErrors.email = 'El formato del correo electrónico no es válido';
        }

        if (!formData.branch) newErrors.branch = 'Selecciona la sucursal';
        if (!formData.area) newErrors.area = 'Selecciona tu área';
        if (!formData.password) {
            newErrors.password = 'La contraseña es obligatoria';
        } else if (formData.password !== confirmPassword) {
            newErrors.confirmPassword = 'Las contraseñas no coinciden';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const trimForm = (data) => {
        const cleanData = { ...data };
        for (const key in cleanData) {
            if (typeof cleanData[key] === 'string') {
                cleanData[key] = cleanData[key].trim();
            }
        }
        return cleanData;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        const trimData = trimForm(formData);
        trimData.registerBy = 'auto';
        trimData.userLevel = 100;
        saveColab(trimData);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-stone-100 via-stone-50 to-stone-200/70 px-4 py-10">
            <div className="w-full max-w-lg bg-white/90 backdrop-blur-sm border border-stone-200/80 shadow-xl shadow-stone-900/5 rounded-2xl p-6 sm:p-8">
                {/* Encabezado con Logo */}
                <div className="flex flex-col items-center text-center mb-7">
                    <div className="w-44 h-16 rounded-2xl bg-stone-50 border border-stone-200/80 shadow-sm flex items-center justify-center p-2 mb-4">
                        <img
                            src="/logo-caja-pio.png"
                            alt="Logo Tablón Digital Pío"
                            className="w-full h-full object-contain"
                        />
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight text-stone-900">
                        Crear cuenta
                    </h1>
                </div>

                {/* Formulario */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <TextField
                            label="Nombre(s)"
                            id="firstName"
                            placeholder="Ej. Esteban"
                            value={formData.firstName}
                            onChange={(e) => updateField('firstName', e.target.value)}
                            required
                            error={errors.firstName}
                        />
                        <TextField
                            label="Apellidos"
                            id="lastName"
                            placeholder="Ej. Pérez Lares"
                            value={formData.lastName}
                            onChange={(e) => updateField('lastName', e.target.value)}
                            required
                            error={errors.lastName}
                        />
                    </div>

                    <TextField
                        label="Correo electrónico"
                        id="email"
                        type="email"
                        placeholder="nombre@empresa.com"
                        value={formData.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        required
                        error={errors.email}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <SelectField
                            label="Sucursal"
                            id="branch"
                            placeholder="Selecciona sucursal"
                            options={[
                                { value: 'Corporativo', label: 'Corporativo' },
                                { value: 'Colotlán', label: 'Colotlán' },
                                { value: 'Tlaltenango', label: 'Tlaltenango' },
                                { value: 'Huejúcar', label: 'Huejúcar' },
                                { value: 'San Martín', label: 'San Martín' },
                                { value: 'Bolaños', label: 'Bolaños' },
                                { value: 'Río Grande', label: 'Río Grande' },
                                { value: 'Teúl', label: 'Teúl' },
                                { value: 'Fresnillo Centro', label: 'Fresnillo Centro' },
                                { value: 'Villa Guerrero', label: 'Villa Guerrero' },
                                { value: 'Puente de Camotlán', label: 'Puente de Camotlán' },
                                { value: 'Huejuquilla', label: 'Huejuquilla' },
                                { value: 'Jerez', label: 'Jerez' },
                                { value: 'Zacatecas', label: 'Zacatecas' },
                                { value: 'Monte Escobedo', label: 'Monte Escobedo' },
                                { value: 'Fresnillo Plateros', label: 'Fresnillo Plateros' },
                                { value: 'Tesistán', label: 'Tesistán' },
                                { value: 'Aguascalientes', label: 'Aguascalientes' },
                                { value: 'Puerto Vallarta', label: 'Puerto Vallarta' },
                            ]}
                            value={formData.branch}
                            onChange={(e) => updateField('branch', e.target.value)}
                            required
                            error={errors.branch}
                        />
                        <SelectField
                            label="Área"
                            id="area"
                            placeholder="Selecciona área"
                            options={[
                                { value: 'Archivo', label: 'Archivo' },
                                { value: 'Auditoría', label: 'Auditoría' },
                                { value: 'Auxiliar Sucursal', label: 'Auxiliar Sucursal' },
                                { value: 'Cajas', label: 'Cajas' },
                                { value: 'Captación', label: 'Captación' },
                                { value: 'CISO', label: 'CISO' },
                                { value: 'Cobranza', label: 'Cobranza' },
                                { value: 'Contabilidad', label: 'Contabilidad' },
                                { value: 'Contraloría', label: 'Contraloría' },
                                { value: 'Crédito', label: 'Crédito' },
                                { value: 'Jefe Sucursal', label: 'Jefe Sucursal' },
                                { value: 'Gerencias', label: 'Gerencias' },
                                { value: 'Jurídico', label: 'Jurídico' },
                                { value: 'Mantenimiento', label: 'Mantenimiento' },
                                { value: 'Mesa de Control', label: 'Mesa de Control' },
                                { value: 'Recepción', label: 'Recepción' },
                                { value: 'Recursos Humanos', label: 'Recursos Humanos' },
                                { value: 'Sistemas', label: 'Sistemas' },
                                { value: 'Tesorería', label: 'Tesorería' },
                                { value: 'Transferencias', label: 'Transferencias' },
                            ]}
                            value={formData.area}
                            onChange={(e) => updateField('area', e.target.value)}
                            required
                            error={errors.area}
                        />
                    </div>

                    <div className="border-t border-stone-100 pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <TextField
                            label="Contraseña"
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={(e) => updateField('password', e.target.value)}
                            required
                            error={errors.password}
                        />
                        <TextField
                            label="Confirmar contraseña"
                            id="confirm-password"
                            type="password"
                            placeholder="••••••••"
                            value={confirmPassword}
                            onChange={(e) => {
                                setConfirmPassword(e.target.value);
                                if (errors.confirmPassword) {
                                    setErrors((prev) => {
                                        const newErrors = { ...prev };
                                        delete newErrors.confirmPassword;
                                        return newErrors;
                                    });
                                }
                            }}
                            required
                            error={errors.confirmPassword}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isPending}
                        className="w-full mt-2 bg-stone-900 hover:bg-stone-800 active:scale-[0.99] text-white rounded-xl py-2.5 text-sm font-semibold shadow-sm transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                    >
                        {isPending ? (
                            <>
                                <svg
                                    className="w-4 h-4 animate-spin text-white"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    <circle
                                        className="opacity-25"
                                        cx="12"
                                        cy="12"
                                        r="10"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                    />
                                    <path
                                        className="opacity-75"
                                        fill="currentColor"
                                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                    />
                                </svg>
                                <span>Registrando...</span>
                            </>
                        ) : (
                            'Registrarse'
                        )}
                    </button>
                </form>

                {/* Pie de tarjeta */}
                <div className="mt-6 pt-5 border-t border-stone-100 text-center">
                    <p className="text-sm text-stone-500">
                        ¿Ya tienes cuenta?{' '}
                        <Link
                            to="/login"
                            className="text-stone-900 font-semibold hover:underline"
                        >
                            Inicia sesión
                        </Link>
                    </p>
                </div>
            </div>
        </div>
)}