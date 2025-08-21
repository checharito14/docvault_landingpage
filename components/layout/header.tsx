'use client';

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

export function Header() {
	const [isScrolled, setIsScrolled] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			const scrollPosition = window.scrollY;
			setIsScrolled(scrollPosition > 100);
		};

		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	return (
		<header className="sticky top-4 z-50 px-4 transition-all duration-300" role="banner">
			<div className={`backdrop-blur-md rounded-2xl shadow-lg mx-auto max-w-6xl transition-all duration-300 ${
				isScrolled 
					? 'bg-slate-900/95' 
					: 'bg-slate-800'
			}`}>
				<div className={`px-6 flex items-center justify-between transition-all duration-300 ${
					isScrolled ? 'py-2' : 'py-3'
				}`}>
					<div className="flex items-center space-x-3">
						<Image
							src="logo.svg"
							alt="Logo DocVault"
							width={isScrolled ? 50 : 70}
							height={isScrolled ? 50 : 70}
							className="transition-all duration-300"
						/>
					</div>

					{/* Navegación principal - Se oculta en scroll en mobile */}
					<nav
						className={`hidden md:flex items-center transition-all duration-300 ${
							isScrolled ? 'space-x-6' : 'space-x-8'
						}`}
						role="navigation"
						aria-label="Navegación principal"
					>
						<a
							href="#features"
							className={`hover:text-slate-300 transition-colors font-medium ${
								isScrolled ? 'text-sm' : ''
							}`}
						>
							Características
						</a>
						<Link
							href="#pricing"
							className={`text-white hover:text-slate-300 transition-colors font-medium ${
								isScrolled ? 'text-sm' : ''
							}`}
						>
							Precios
						</Link>

						<Link
							href="#contact"
							className={`text-white hover:text-slate-300 transition-colors font-medium ${
								isScrolled ? 'text-sm' : ''
							}`}
						>
							Contacto
						</Link>
					</nav>
				</div>
			</div>
		</header>
	);
}
