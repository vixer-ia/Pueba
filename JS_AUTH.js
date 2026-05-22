/*
  Acceso abierto para la copia de prueba de OCCHIAPP.
  No usa Firebase ni solicita credenciales.
*/

(function(){
  const STORAGE_SESSION = "oa_session";
  const DASHBOARD_URL = "PANTALLA_PRINCIPAL.html";
  const HOME_URL = "index.html";

  const TEST_SESSION = {
    name: "Usuario de prueba",
    email: "prueba@occhiapp.local",
    role: "Modo prueba",
    provider: "trial"
  };

  function getSession(){
    try { return JSON.parse(localStorage.getItem(STORAGE_SESSION)); }
    catch(e){ return null; }
  }

  function setSession(sessionObj){
    localStorage.setItem(STORAGE_SESSION, JSON.stringify(sessionObj));
  }

  function clearSession(){
    localStorage.removeItem(STORAGE_SESSION);
  }

  function ensureTestSession(){
    const session = getSession() || TEST_SESSION;
    setSession(session);
    return session;
  }

  function hydrateSession(session){
    const values = {
      name: session?.name || TEST_SESSION.name,
      email: session?.email || TEST_SESSION.email,
      role: session?.role || TEST_SESSION.role
    };

    document.querySelectorAll("[data-session]").forEach(el => {
      const key = el.getAttribute("data-session");
      el.textContent = values[key] || "";
    });
  }

  function startTrial(){
    setSession(TEST_SESSION);
    window.location.href = DASHBOARD_URL;
  }

  function wireStartButtons(){
    document.querySelectorAll('[data-action="start-trial"]').forEach(btn => {
      btn.addEventListener("click", function(e){
        e.preventDefault();
        startTrial();
      });
    });
  }

  function wireLogout(){
    const btnById = document.getElementById("btnLogout");
    const btnsData = document.querySelectorAll('[data-action="logout"]');
    const all = [...(btnById ? [btnById] : []), ...btnsData];

    all.forEach(btn => btn.addEventListener("click", function(e){
      e.preventDefault();
      clearSession();
      window.location.href = HOME_URL;
    }));
  }

  function wirePasswordChange(){
    const form = document.getElementById("passwordChangeForm");
    if(!form){ return; }

    form.addEventListener("submit", function(e){
      e.preventDefault();
      alert("La prueba abierta no usa contraseña.");
      form.reset();
    });
  }

  function guardProtected(){
    const needAccess = document.documentElement.hasAttribute("data-protected");
    const session = needAccess ? ensureTestSession() : getSession();
    hydrateSession(session || TEST_SESSION);
  }

  document.addEventListener("DOMContentLoaded", function(){
    wireStartButtons();
    wireLogout();
    wirePasswordChange();
    guardProtected();
  });
})();
