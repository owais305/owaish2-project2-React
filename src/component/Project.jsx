import React from 'react';
import './Project.css'
export const Project = () => {
    return (
        <>
            <section className="projects" id="projects">
                <h2 className="section-title">My Projects</h2>
                <p className="section-subtitle">
                    Some of the work I’ve done recently
                </p>

                <div className="project-container">
                    <div className="project-card">
                        <img
                            src="/Screenshot 2025-11-13 122542.png"
                            alt="Project 1"
                            height="100%"
                            width="100%"
                        />
                        <div className="project-info">
                            <h3>Watches Website</h3>
                            <p>
                                A responsive personal portfolio built using HTML, CSS, and
                                JavaScript.
                            </p>
                            <a
                                href="https://mp-watches2.vercel.app"
                                className="btn small"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                View Project
                            </a>
                        </div>
                    </div>

                    <div className="project-card">
                        <img
                            src="https://img.freepik.com/free-photo/showing-cart-trolley-shopping-online-sign-graphic_53876-133967.jpg?semt=ais_hybrid&w=740&q=80"
                            alt="Project 2"
                        />
                        <div className="project-info">
                            <h3>E-Commerce Store</h3>
                            <p>
                                Online shop built with React and Node.js featuring cart &
                                payment integration.
                            </p>
                            <a href="#" className="btn small">
                                View Project
                            </a>
                        </div>
                    </div>

                    <div className="project-card">
                        <img
                            src="https://uizard.io/static/89cb1d30cdee9c19b0ce72efe004ff49/a8e47/f5e31989f816c5b15c47cd54b0eb0b30b210b6f0-1440x835.png"
                            alt="Project 3"
                        />
                        <div className="project-info">
                            <h3>Weather App</h3>
                            <p>
                                A weather forecasting app using OpenWeather API with a clean UI.
                            </p>
                            <a href="#" className="btn small">
                                View Project
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};