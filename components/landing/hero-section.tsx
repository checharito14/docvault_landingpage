import { Button } from "@/components/ui/button";
import Link from "next/link";
// import { Badge } from "@/components/ui/badge";
// import { Cloud, Shield, Users, FileText, CheckCircle } from "lucide-react";
import Image from "next/image";

export function HeroSection() {
	return (
		<section
			className="relative py-20 overflow-hidden bg-cover bg-center bg-no-repeat px-10"
			style={{ backgroundImage: "url(/bak2.svg)" }}
			itemScope
			itemType="https://schema.org/SoftwareApplication"
		>
			{/* Overlay para mejorar legibilidad del texto */}
			{/* <div
				className="absolute inset-0 bg-slate-900/60"
				aria-hidden="true"
			></div> */}

			{/* Background decorative elements - opcional, puedes mantenerlos o quitarlos
			<div className="absolute inset-0" aria-hidden="true">
				<div className="absolute top-20 left-10 w-64 h-64 rounded-full border border-slate-700 opacity-20"></div>
				<div className="absolute bottom-20 right-10 w-96 h-96 rounded-full border border-slate-700 opacity-10"></div>
			</div> */}

			<div className="container mx-auto px-4 relative z-10">
				<div className="grid lg:grid-cols-2 gap-12 items-center">
					<div className="space-y-8">
						<div className="space-y-4">
							<h1
								className="text-5xl lg:text-6xl font-bold text-white leading-tight"
								itemProp="name"
							>
								Tu solución segura para
								<span className="bg-gradient-to-r from-blue-400 via-purple-500 to-yellow-400 bg-clip-text text-transparent">
									{" "}
									documentos importantes
								</span>
							</h1>
							<p
								className="text-xl text-slate-300 leading-relaxed"
								itemProp="description"
							>
								Almacena, organiza y accede a todos tus
								documentos en un solo lugar.
								<br /> Con DocVault, tus archivos están seguros
								y siempre disponibles cuando los necesites.
							</p>
						</div>
						<Link
							href="https://github.com/checharito14/frontend_gestor_archivos/releases/download/v1.0.0/DocVault.exe"
							target="_blank"
							rel="noopener noreferrer"
						>
							<Button
								size="lg"
								className="bg-indigo-500 hover:bg-indigo-600 text-lg px-8 py-3
								cursor-pointer"
							>
								Descargar ahora
							</Button>
						</Link>
					</div>

					<div className="relative">
						{/* Contenedor principal con múltiples ventanas superpuestas */}
						<div className="relative">
							{/* Ventana de fondo (escritorio) */}
							<div className="absolute top-8 left-4 w-80 h-60 bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl border border-slate-600/30 shadow-xl backdrop-blur-sm transform rotate-3 z-10">
								<div className="flex items-center space-x-2 p-3 bg-slate-700/40 rounded-t-2xl">
									<div className="w-2.5 h-2.5 rounded-full bg-red-400/70"></div>
									<div className="w-2.5 h-2.5 rounded-full bg-yellow-400/70"></div>
									<div className="w-2.5 h-2.5 rounded-full bg-green-400/70"></div>
								</div>
								<div className="p-4 opacity-60">
									<div className="w-full h-4 bg-slate-600/50 rounded mb-2"></div>
									<div className="w-3/4 h-4 bg-slate-600/50 rounded mb-2"></div>
									<div className="w-1/2 h-4 bg-slate-600/50 rounded"></div>
								</div>
							</div>

							{/* Ventana móvil */}
							<div className="absolute top-4 right-8 w-32 h-56 bg-gradient-to-br from-slate-800/70 to-slate-900/70 rounded-xl border border-slate-600/40 shadow-lg backdrop-blur-sm transform -rotate-6 z-20">
								<div className="w-full h-1 bg-slate-600/50 rounded-full mx-auto mt-2"></div>
								<div className="p-2 mt-2">
									<div className="w-full h-2 bg-slate-600/40 rounded mb-1"></div>
									<div className="w-2/3 h-2 bg-slate-600/40 rounded mb-1"></div>
									<div className="w-full h-2 bg-slate-600/40 rounded mb-1"></div>
								</div>
							</div>

							{/* Ventana principal (más grande y centrada) */}
							<div className="relative bg-gradient-to-br from-slate-800/90 to-slate-900/90 rounded-3xl p-4 border border-slate-600/50 shadow-2xl backdrop-blur-md z-30">
								{/* Barra superior elegante */}
								<div className="flex items-center justify-between mb-4 bg-slate-700/50 rounded-t-2xl px-6 py-3">
									<div className="flex items-center space-x-3">
										<div className="w-3 h-3 rounded-full bg-red-400"></div>
										<div className="w-3 h-3 rounded-full bg-yellow-400"></div>
										<div className="w-3 h-3 rounded-full bg-green-400"></div>
									</div>
									<div className="text-slate-200 text-sm font-medium">
										DocVault - Dashboard
									</div>
									<div className="flex items-center space-x-2">
										<div className="w-4 h-4 bg-slate-600/60 rounded"></div>
									</div>
								</div>

								{/* Imagen principal de la aplicación */}
								<div className="relative bg-white/5 rounded-2xl p-2 min-h-[400px] overflow-hidden">
									<Image
										src="/mainscreen.png"
										alt="DocVault Application Interface"
										fill
										className="rounded-xl"
										priority
									/>
									{/* Overlay sutil para integración */}
									<div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent rounded-xl"></div>
								</div>
							</div>

							{/* Efectos decorativos flotantes */}
							<div className="absolute -top-4 -right-4 w-8 h-8 bg-indigo-500/20 rounded-full blur-lg animate-pulse"></div>
							<div className="absolute -bottom-4 -left-4 w-6 h-6 bg-purple-500/20 rounded-full blur-md animate-pulse delay-1000"></div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
