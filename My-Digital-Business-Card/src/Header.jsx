export default function Header(){
    return (
        <header>
            <img src="/src/assets/farah-pf-noBG.png" alt="Farah Picture" />
            <div className="header-text-container">
                <h1>Farah Hossam</h1>
                <p>Frontend Developer</p>
                <div className="header-links">
                    <a href="mailto:farahossam10@gmail.com" className="mail-link"><i class="fa-solid fa-envelope"></i> Email</a>
                    <a href="https://linkedin.com/in/farahhossam10" className="linkedin-link"><i class="fa-brands fa-linkedin"></i> Linkedin</a>
                </div>
            </div>
        </header>
    )
}