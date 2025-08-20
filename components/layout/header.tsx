import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export function Header() {
	return (
		<header className="sticky z-50" role="banner">
			<div className="bg-white shadow-lg mx-auto">
				<div className="px-6 py-4 flex items-center justify-between">
					<div className="flex items-center space-x-3">
						<Image
							src="logo.svg"
							alt="Logo DocVault"
							width={60}
							height={60}
						/>
						<span className="text-2xl font-bold text-slate-900">
							DocVault
						</span>
					</div>
					{/* Navegación principal */}
					<nav
						className="hidden md:flex items-center space-x-8"
						role="navigation"
						aria-label="Navegación principal"
					>
						<a
							href="#features"
							className="text-slate-600 hover:text-slate-900 transition-colors font-medium"
						>
							Características
						</a>
						<Link
							href="#pricing"
							className="text-slate-600 hover:text-slate-900 transition-colors font-medium"
						>
							Precios
						</Link>
						<Link
							href="#contact"
							className="text-slate-600 hover:text-slate-900 transition-colors font-medium"
						>
							Contacto
						</Link>
					</nav>
					{/* Botones de autenticación */}
					<div className="flex items-center space-x-4">
						<Button
							variant="ghost"
							className="text-slate-600 hover:text-slate-900 hover:bg-slate-100"
						>
							Iniciar Sesión
						</Button>
						<Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-6">
							Registrarse
						</Button>
					</div>
				</div>
			</div>
		</header>
	);
}
