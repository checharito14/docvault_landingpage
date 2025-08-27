import Image from "next/image";

export function Header() {
	return (
		<>
			<div className="absolute top-6 left-10">
				<Image
					src="logo.svg"
					alt="Logo DocVault"
					width={120}
					height={120}
					className="drop-shadow-lg"
				/>
			</div>

			<header className="pt-20" role="banner">
				<h1 className="text-5xl text-center font-bold text-white">
					Doc
					<span className="bg-gradient-to-r from-blue-400 via-purple-500 to-yellow-400 bg-clip-text text-transparent">
						Vault
					</span>
				</h1>
			</header>
		</>
	);
}
