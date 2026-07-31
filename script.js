(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const btnSave = document.getElementById("btnSaveContact");
  if (btnSave) {
    btnSave.addEventListener("click", () => {
      const vcf = buildVCard();
      // CORRECCIÓN: Extensión .vcf para que el teléfono lo procese
      downloadTextFile("IMDSUR-Contacto.vcf", vcf);
      simpleAlert("Contacto descargado. Ábrelo para guardar en tu agenda.");
    });
  }

  const btnCopy = document.getElementById("btnCopyLink");
  if (btnCopy) {
    btnCopy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        simpleAlert("Link copiado.");
      } catch {
        simpleAlert(
          "No se pudo copiar automáticamente. Copia manual: " +
            window.location.href,
        );
      }
    });
  }

  function buildVCard() {
    const lines = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:;IMDSUR;;;",
      "FN:IMDSUR - Insumos Médicos",
      "ORG:Insumos Médicos Del Sureste",
      "TITLE:Atención a Clientes",
      "TEL;TYPE=WORK,VOICE:+529612502903",
      "EMAIL;TYPE=INTERNET:imdsur_sensores@hotmail.com",
      "ADR;TYPE=WORK:;;Calle 6a oriente sur #332 col. copoya;Tuxtla Gutierrez;Chiapas;;México",
      "X-SOCIALPROFILE;TYPE=facebook:https://www.facebook.com/imdsur13ventas",
      "NOTE:Compra y venta de equipo médico hospitalario, soporte técnico y remanufacturación.",
      "END:VCARD",
    ];
    return lines.join("\n");
  }

  function downloadTextFile(filename, content) {
    const blob = new Blob([content], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function simpleAlert(message) {
    alert(message);
  }
})();
(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const btnSave = document.getElementById("btnSaveContact");
  if (btnSave) {
    btnSave.addEventListener("click", () => {
      const vcf = buildVCard();
      // CORRECCIÓN: Extensión .vcf para que el teléfono lo procese
      downloadTextFile("IMDSUR-Contacto.vcf", vcf);
      simpleAlert("Contacto descargado. Ábrelo para guardar en tu agenda.");
    });
  }

  const btnCopy = document.getElementById("btnCopyLink");
  if (btnCopy) {
    btnCopy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        simpleAlert("Link copiado.");
      } catch {
        simpleAlert(
          "No se pudo copiar automáticamente. Copia manual: " +
            window.location.href,
        );
      }
    });
  }

  function buildVCard() {
    const lines = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:;IMDSUR;;;",
      "FN:IMDSUR - Insumos Médicos",
      "ORG:Insumos Médicos Del Sureste",
      "TITLE:Atención a Clientes",
      "TEL;TYPE=WORK,VOICE:+529612502903",
      "EMAIL;TYPE=INTERNET:imdsur_sensores@hotmail.com",
      "ADR;TYPE=WORK:;;Calle 6a oriente sur #332 col. copoya;Tuxtla Gutierrez;Chiapas;;México",
      "X-SOCIALPROFILE;TYPE=facebook:https://www.facebook.com/imdsur13ventas",
      "NOTE:Compra y venta de equipo médico hospitalario, soporte técnico y remanufacturación.",
      "END:VCARD",
    ];
    return lines.join("\n");
  }

  function downloadTextFile(filename, content) {
    const blob = new Blob([content], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function simpleAlert(message) {
    alert(message);
  }
})();
