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

    const { mutate: saveColab } = useMutation({
        mutationFn: autoregisterApi.newColab,
        onSuccess: async (data) => {
            const result = await Swal.fire({
                title: 'Bienvenido!',
                text: "Usuario creado correctamente.",
                icon: 'success',
                confirmButtonColor: '#3085d6',
                confirmButtonText: 'Ir al login',
            });

            if (result.isConfirmed) {
                setFormData(initialFormData);
                setErrors({});
                navigate('/login');
            }
        },
        onError: (error) => {
            console.error('Error al guardar el colaborador:', error);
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
        if (!formData.firstName) newErrors.firstName = "El nombre es obligatorio";
        if (!formData.lastName) newErrors.lastName = "El apellido es obligatorio";
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email) {
            newErrors.email = "El correo electrónico es obligatorio";
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = "El formato del correo electrónico no es válido";
        }
        if (!formData.branch) newErrors.branch = "Selecciona la sucursal";
        if (!formData.area) newErrors.area = "Selecciona tu area";
        if(formData.password !== confirmPassword) newErrors.password = "Las contraseñas no coinciden"
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const trimForm = (data) => {
        const cleanData = { ...data };
        for (const key in cleanData) {
            if (typeof cleanData[key] === "string") {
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
        <div className="min-h-screen flex flex-col items-center justify-center bg-stone-50 py-10 px-4 gap-5">
            <form
                onSubmit={handleSubmit}
                className="bg-white border border-stone-200/80 shadow-sm rounded-2xl p-6 sm:p-8 w-full max-w-lg space-y-5"
            >
                <div className="space-y-1">
                    <h1 className="text-2xl font-semibold tracking-tight text-stone-900">
                        Crear cuenta
                    </h1>
                    <p className="text-sm text-stone-500">
                        Completa tus datos para registrar tu acceso al sistema.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <TextField
                        label="Nombre(s)"
                        id="firstName"
                        placeholder="Ej. Juan Carlos"
                        value={formData.firstName}
                        onChange={(e) => updateField("firstName", e.target.value)}
                        required
                        error={errors.firstName}
                    />
                    <TextField
                        label="Apellidos"
                        id="lastName"
                        placeholder="Ej. Pérez López"
                        value={formData.lastName}
                        onChange={(e) => updateField("lastName", e.target.value)}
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
                    onChange={(e) => updateField("email", e.target.value)}
                    required
                    error={errors.email}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <SelectField
                        label="Sucursal"
                        id="branch"
                        placeholder="Selecciona sucursal"
                        options={[
                            { value: "Corporativo", label: "Corporativo" },
                            { value: "Colotlán", label: "Colotlán" },
                            { value: "Tlaltenango", label: "Tlaltenango" },
                            { value: "Huejúcar", label: "Huejúcar" },
                            { value: "San Martín", label: "San Martín" },
                            { value: "Bolaños", label: "Bolaños" },
                            { value: "Río Grande", label: "Río Grande" },
                            { value: "Teúl", label: "Teúl" },
                            { value: "Fresnillo Centro", label: "Fresnillo Centro" },
                            { value: "Villa Guerrero", label: "Villa Guerrero" },
                            { value: "Puente de Camotlán", label: "Puente de Camotlán" },
                            { value: "Huejuquilla", label: "Huejuquilla" },
                            { value: "Jerez", label: "Jerez" },
                            { value: "Zacatecas", label: "Zacatecas" },
                            { value: "Monte Escobedo", label: "Monte Escobedo" },
                            { value: "Fresnillo Plateros", label: "Fresnillo Plateros" },
                            { value: "Tesistán", label: "Tesistán" },
                            { value: "Aguascalientes", label: "Aguascalientes" },
                            { value: "Puerto Vallarta", label: "Puerto Vallarta" },
                        ]}
                        value={formData.branch}
                        onChange={(e) => updateField("branch", e.target.value)}
                        required
                        error={errors.branch}
                    />
                    <SelectField
                        label="Área"
                        id="area"
                        placeholder="Selecciona área"
                        options={[
                            { value: "Archivo", label: "Archivo" },
                            { value: "Auditoría", label: "Auditoría" },
                            { value: "Auxiliar Sucursal", label: "Auxiliar Sucursal" },
                            { value: "Cajas", label: "Cajas" },
                            { value: "Captación", label: "Captación" },
                            { value: "CISO", label: "CISO" },
                            { value: "Cobranza", label: "Cobranza" },
                            { value: "Contabilidad", label: "Contabilidad" },
                            { value: "Contraloría", label: "Contraloría" },
                            { value: "Crédito", label: "Crédito" },
                            { value: "Jefe Sucursal", label: "Jefe Sucursal" },
                            { value: "Gerencia ADMON", label: "Gerencia ADMON" },
                            { value: "Gerencia General", label: "Gerencia General" },
                            { value: "Gerencia Operaciones", label: "Gerencia Operaciones" },
                            { value: "Jurídico", label: "Jurídico" },
                            { value: "Mantenimiento", label: "Mantenimiento" },
                            { value: "Mesa de Control", label: "Mesa de Control" },
                            { value: "Recepción", label: "Recepción" },
                            { value: "Recursos Humanos", label: "Recursos Humanos" },
                            { value: "Sistemas", label: "Sistemas" },
                            { value: "Tesorería", label: "Tesorería" },
                            { value: "Transferencias", label: "Transferencias" },
                        ]}
                        value={formData.area}
                        onChange={(e) => updateField("area", e.target.value)}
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
                        onChange={(e) => updateField("password", e.target.value)}
                        required
                        error={errors.password}
                    />
                    <TextField
                        label="Confirmar contraseña"
                        id="confirm-password"
                        type="password"
                        placeholder="••••••••"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        error={errors.confirmPassword}
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-stone-900 hover:bg-stone-800 active:scale-[0.99] transition-all text-white rounded-lg py-2.5 text-sm font-medium cursor-pointer disabled:opacity-50"
                >
                    Registrarse
                </button>
            </form>

            <p className="text-center text-sm text-stone-500">
                ¿Ya tienes cuenta?{' '}
                <Link
                    to="/login"
                    className="text-stone-900 font-medium hover:underline underline-offset-4"
                >
                    Inicia sesión
                </Link>
            </p>
        </div>
)}