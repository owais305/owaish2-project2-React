import React from 'react'
import './Navbar.css'
export const Navbar = () => {
    return (
        <>
            {/* <!-- ===== HEADER ===== --> */}
            <header>
                <h2 class="logo">Owais</h2>
                <nav class="navbar">
                    <a href="#" class="active">Home</a>
                    <a href="#about">About</a>
                    <a href="#projects">Projects</a>
                    <a href="#">Resume</a>
                    <a href="#blog">Blog</a>
                    <a href="#contact">Contact</a>
                </nav>
            </header>
        </>
    )
}
