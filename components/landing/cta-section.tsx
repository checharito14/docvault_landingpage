import { Button } from "@/components/ui/button";
import Link from "next/link";

export function CTASection() {
	return (
		<section className="py-20">
			<div className="max-w-6xl mx-auto px-4">
				{/* <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-12 text-center"> */}
				<div className=" bg-white rounded-2xl p-12 text-center">
					<h2 className="text-4xl font-bold text-gray-800 mb-4">
						¿Listo para organizar tus documentos?
					</h2>
					<p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
						Únete a miles de usuarios que ya confían en DocVault
						para gestionar sus documentos.
					</p>

					<Link
						href="https://github.com/checharito14/frontend_gestor_archivos/releases/download/v1.0.0/DocVault.exe"
						target="_blank"
						rel="noopener noreferrer"
					>
						<Button
							size="xl"
							className="bg-indigo-500 hover:bg-indigo-600 text-lg px-10 py-5 cursor-pointer"
						>
							Únete a DocVault
						</Button>
					</Link>
				</div>
			</div>
		</section>
	);
}
