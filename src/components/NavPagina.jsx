import { useState } from "react";
import { NavLink } from "react-router-dom";
import '../App.css'

export default function Nav() {

   function claseactiva({ isActive, isPending }) {
    return isPending ? "pending" : isActive ? "active" : "";
  }
  
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [subMenuAbierto, setSubMenuAbierto] = useState(null);

  function claseActiva({ isActive, isPending }) {
    const estado = isPending ? "pending" : isActive ? "active" : "";
    return `nav-link ${estado}`.trim();
  }

  function toggleSubMenu(nombre) {
    setSubMenuAbierto((prev) => (prev === nombre ? null : nombre));
  }

  function cerrarMenus() {
    setMenuAbierto(false);
    setSubMenuAbierto(null);
  }

  return (
    <nav className="menu-bar" aria-label="Navegación principal">
      <button
        type="button"
        className={`hamburguesa ${menuAbierto ? "activo" : ""}`}
        aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
        aria-controls="menu-principal"
        aria-expanded={menuAbierto}
        onClick={() => setMenuAbierto((prev) => !prev)}
      >
        <span />
        <span />
        <span />
      </button>

      <ul id="menu-principal" className={`menus ${menuAbierto ? "abierto" : ""}`}>
        <li>
          <NavLink
            to="/"
            end
            className={claseActiva}
            data-i18n="inicio"
            onClick={cerrarMenus}
          >
            Inicio
          </NavLink>
        </li>

        <li className="desplegable">
          <NavLink
            to="/ExperienciaSmart"
            className={claseActiva}
            data-i18n="expSmart"
            onClick={cerrarMenus}
          >
            Experiencia Smart
          </NavLink>
        </li>

        <li
          className={`desplegable ${subMenuAbierto === "categorias" ? "open" : ""}`}
        >
          <NavLink
            to="/categorias"
            className={claseActiva}
            data-i18n="categorias"
            onClick={cerrarMenus}
          >
            Categorias
          </NavLink>
        </li>


        <li
          className={`desplegable ${subMenuAbierto === "soporte" ? "open" : ""}`}
        >
          <button
            type="button"
            className="nav-link nav-link--submenu"
            aria-expanded={subMenuAbierto === "soporte"}
            aria-controls="submenu-soporte"
            data-i18n="sopAyu"
            onClick={() => toggleSubMenu("soporte")}
          >
            Soporte / Ayuda
          </button>
          <ul id="submenu-soporte" className="submenu">
            <li>
              <NavLink
                to="/contactanos"
                className={claseActiva}
                data-i18n="contacto"
                onClick={cerrarMenus}
              >
                Contactanos
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/nuestro-equipo"
                className={claseActiva}
                data-i18n="nuestEquip"
                onClick={cerrarMenus}
              >
                Nuestro Equipo
              </NavLink>
            </li>
            </ul>
            
        </li>
      </ul>
    </nav>
  );
}