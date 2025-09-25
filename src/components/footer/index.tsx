import './index.scss';

export default function Rodape() {
  return (
    <div className="rodape">
      <div className="social">
        <a target="_blank" rel="noopener noreferrer" href="https://api.whatsapp.com/send/?phone=5519999615261&text&type=phone_number&app_absent=0">
          <i className="ri-whatsapp-line"></i>
        </a>
        <a target="_blank" rel="noopener noreferrer" href="https://www.instagram.com/fanti.dev">
          <i className="ri-instagram-line"></i>
        </a>
        <a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/lucas-marani-fanti-a5b32425a">
          <i className="ri-linkedin-box-fill"></i>
        </a>
        <a target="_blank" rel="noopener noreferrer" href="https://github.com/LucasFant1">
          <i className="ri-github-fill"></i>
        </a>
      </div>

      <div className="copy">
        <h4>FantiDev – ©Copyright – Todos os direitos reservados</h4>
      </div>
    </div>
  );
}