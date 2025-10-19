
import { Storage } from "./storage.js";
const onlyDigits = v => (v||"").replace(/\D+/g,"");
const validateEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v||"");
const validateCPF = v => onlyDigits(v).length === 11;
const validatePhone = v => { const d=onlyDigits(v); return d.length>=10 && d.length<=11; };
const validateCEP = v => onlyDigits(v).length === 8;
const validateDate = v => {
  if (!v) return false;
  const d = new Date(v);
  const now = new Date();
  if (Number.isNaN(+d)) return false;
  const age = (now - d) / (1000 * 60 * 60 * 24 * 365.25);
  return d <= now && age >= 18 && age <= 120;
};
const validateRequired = v => (v||"").trim().length>1;

function setFieldError(input, msg){
  let e = input.parentElement.querySelector(".field-error");
  if(!e){ e=document.createElement("div"); e.className="field-error"; input.parentElement.appendChild(e); }
  e.textContent = msg || "";
  e.style.color = "#e53e3e"; e.style.fontSize = ".875rem"; e.style.marginTop = "4px";
}
function clearFieldError(input){ const e=input.parentElement.querySelector(".field-error"); if(e) e.textContent=""; }

function attachLiveValidation(form){
  const rules = {
    nome: validateRequired, email: validateEmail, cpf: validateCPF, telefone: validatePhone,
    dataNascimento: validateDate, endereco: validateRequired, cep: validateCEP, cidade: validateRequired, estado: v=>!!v && v!==""
  };
  Object.keys(rules).forEach(name => {
    const input = form.querySelector(`[name="${name}"]`) || form.querySelector(`#${name}`);
    if(!input) return;
    const run = () => { const ok = rules[name](input.value); ok ? clearFieldError(input) : setFieldError(input, "Valor inválido ou incompleto."); return ok; };
    ["input","change","blur"].forEach(evt => input.addEventListener(evt, run));
  });
}

function toast(message, type="success"){
  let t = document.querySelector(".toast");
  if(!t){ t=document.createElement("div"); t.className="toast"; document.body.appendChild(t); }
  t.textContent = message;
  t.style.background = type==="success" ? "#2f855a" : "#e53e3e";
  t.style.color="#fff"; t.style.padding="12px 16px"; t.style.borderRadius="10px";
  t.style.position="fixed"; t.style.right="20px"; t.style.bottom="20px"; t.style.boxShadow="0 4px 14px rgba(0,0,0,.15)"; t.style.opacity=".98";
  setTimeout(()=>{ if(t && t.parentElement) t.parentElement.removeChild(t); }, 2600);
}

function validateAll(form){
  let valid = true;
  form.querySelectorAll("input,select,textarea").forEach(input => { if(input.willValidate && !input.checkValidity()) valid=false; });
  const custom = { email: validateEmail, cpf: validateCPF, telefone: validatePhone, cep: validateCEP, dataNascimento: validateDate };
  Object.keys(custom).forEach(name => {
    const input = form.querySelector(`[name="${name}"]`) || form.querySelector(`#${name}`);
    if (input && !custom[name](input.value)){ valid=false; setFieldError(input, "Valor inválido ou incompleto."); }
  });
  return valid;
}

export function initFormValidation(){
  const form = document.querySelector("#cadastroForm") || document.querySelector("form");
  if(!form) return;
  attachLiveValidation(form);
  // Máscaras de entrada
  function applyMasks(form){
    const cpf = form.querySelector('#cpf') || form.querySelector('[name="cpf"]');
    const tel = form.querySelector('#telefone') || form.querySelector('[name="telefone"]');
    const cep = form.querySelector('#cep') || form.querySelector('[name="cep"]');

    cpf && cpf.addEventListener('input', (e)=>{
      let v = e.target.value.replace(/\D/g,'');
      v = v.replace(/(\d{3})(\d)/, '$1.$2');
      v = v.replace(/(\d{3})(\d)/, '$1.$2');
      v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
      e.target.value = v;
    });

    tel && tel.addEventListener('input', (e)=>{
      let v = e.target.value.replace(/\D/g,'');
      v = v.replace(/^(\d{2})(\d)/g, '($1) $2');
      v = v.replace(/(\d{5})(\d{4})$/, '$1-$2');
      e.target.value = v;
    });

    cep && cep.addEventListener('input', (e)=>{
      let v = e.target.value.replace(/\D/g,'');
      v = v.replace(/^(\d{5})(\d{1,3})$/, '$1-$2');
      e.target.value = v;
    });
  }

  applyMasks(form);

  // Fallback: se houver botão com id, garante submit explícito
  const btn = document.getElementById("btn-enviar");
  if(btn && form){
    btn.addEventListener("click", (ev) => {
      // Simula comportamento de submit padrão
      if (btn.getAttribute("type") !== "submit") {
        ev.preventDefault();
        form.requestSubmit ? form.requestSubmit() : form.submit();
      }
    });
  }

  form.addEventListener("reset", ()=>{ form.querySelectorAll('.field-error').forEach(e=>e.textContent=''); });
  form.addEventListener("submit", (e)=>{
    e.preventDefault();
    if(!validateAll(form)){
      // foca no primeiro campo inválido
      const firstInvalid = form.querySelector(':invalid') || form.querySelector('.field-error:not(:empty)')?.previousElementSibling;
      if (firstInvalid && typeof firstInvalid.focus === 'function') {
        firstInvalid.focus(); firstInvalid.scrollIntoView({behavior:'smooth', block:'center'});
      }
      toast("Verifique os campos destacados.", "error");
      return;
    }
    const data = Object.fromEntries(new FormData(form).entries());
    ["cpf","telefone","cep"].forEach(k => { if(data[k]) data[k] = onlyDigits(data[k]); });
    const tipo = form.querySelector('[name="tipoCadastro"]:checked')?.value || "voluntario";
    Storage.add({ tipoCadastro: tipo, ...data });
    form.reset();
    toast("Cadastro salvo com sucesso!");
  });
}
