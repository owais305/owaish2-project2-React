import React from 'react'
import './Home.css'
export const Home = () => {
    return (
        <>
            <section className="home" id="home">
                <div className="profile-img">
                    <img
                        src="https://i.pinimg.com/474x/fa/d5/e7/fad5e79954583ad50ccb3f16ee64f66d.jpg"
                        alt="profile"
                    />
                </div>

                <div className="content">
                    <p>Hi I’m <span className="changing-text"></span></p>
                    <h1>Owais</h1>

                    <p className="description">
                        I’m a passionate Front-End Developer and creative designer who loves turning ideas into interactive digital
                        experiences.
                        With a strong eye for detail and a drive for clean, modern design, I enjoy crafting websites that are both
                        visually appealing and user-friendly.
                    </p>

                    <div className="buttons">
                        <a href="#" className="btn">Download CV</a>
                        <a href="#" className="btn outline">Contact</a>
                    </div>

                    <div className="social">
                        <a href="#"><i className="fab fa-linkedin"></i></a>
                        <a href="#"><i className="fab fa-github"></i></a>
                        <a href="#"><i className="fab fa-instagram"></i></a>
                        <a href="#"><i className="fab fa-twitter"></i></a>
                    </div>
                </div>
            </section>
        </>
    )
}