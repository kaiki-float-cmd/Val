// gsap.registerPlugin(
//     ScrollTrigger,
//     SplitText
// );

// gsap.fromTo(".barra_rol",
//     { scaleX: 0 },
//     {
//         scaleX: 1,
//         ease: "none",
//         scrollTrigger: {
//             trigger: document.documentElement,
//             start: "top top",
//             end: "bottom bottom",
//             scrub: 0.3
//         }
//     }
// );

// const card = [
//     [
//         0,
//         "Cada planta chega com uma cartinha",
//         "Substrato orgânico",
//         "Presenteie com val",
//         "Oficinas de terrário",
//         "Transporte cuidadoso",
//         "Amor em cada vaso",
//     ]
// ];

// function add_cards() {

//     for (let i = 1; i <= 6; i++) {
//         document.querySelector(`.card${i} h4`).innerHTML = card[0][i];
//     }
// }

// add_cards();

// // cabecalho configs

// let scroll_antes = 0;

// window.addEventListener("scroll", () => {
//     const scroll_atual = window.scrollY;
//     const cabecalho = document.getElementById("cabecalho");
//     const login = document.querySelector(".login");
//     const logo_caixa = document.querySelector(".logo_caixa");

//     scroll_antes = scroll_atual;
// })

// // carrossel

// function carrossel() {
//     const carrossel = document.querySelector(".carrossel");
//     const m1 = document.querySelector(".m1");
//     const m2 = document.querySelector(".m2");
//     const m3 = document.querySelector(".m3");
//     const m4 = document.querySelector(".m4");
//     const m5 = document.querySelector(".m5");
//     let cont = 1;

//     setInterval(() => {
//         switch (cont) {
//             case 1:
//                 carrossel.classList.remove("carrossel_anima");
//                 carrossel.classList.add("carrossel_antes");
//                 setTimeout(() => {
//                     carrossel.classList.remove("carrossel_antes");
//                     carrossel.classList.add("carrossel_anima");
//                 }, 200);
//                 carrossel.innerHTML = `<img src="assets/hero/camadas/hero_fundo_2.webp" alt="Camada do fundo" class="fundo_2 fundo">`;
//                 cont = 2;
//                 m1.classList.remove("m_active");
//                 m2.classList.add("m_active");
//                 break;
//             case 2:
//                 carrossel.classList.remove("carrossel_anima");
//                 carrossel.classList.add("carrossel_antes");
//                 setTimeout(() => {
//                     carrossel.classList.remove("carrossel_antes");
//                     carrossel.classList.add("carrossel_anima");
//                 }, 200);
//                 carrossel.innerHTML = `<img src="assets/hero/camadas/hero_fundo_3.webp" alt="Camada do fundo" class="fundo_3 fundo">`;
//                 cont = 3;
//                 m2.classList.remove("m_active");
//                 m3.classList.add("m_active");
//                 break;
//             case 3:
//                 carrossel.classList.remove("carrossel_anima");
//                 carrossel.classList.add("carrossel_antes");
//                 setTimeout(() => {
//                     carrossel.classList.remove("carrossel_antes");
//                     carrossel.classList.add("carrossel_anima");
//                 }, 200);
//                 carrossel.innerHTML = `<img src="assets/hero/camadas/hero_fundo_4.webp" alt="Camada do fundo" class="fundo_4 fundo">`;
//                 cont = 4;
//                 m3.classList.remove("m_active");
//                 m4.classList.add("m_active");
//                 break;
//             case 4:
//                 carrossel.classList.remove("carrossel_anima");
//                 carrossel.classList.add("carrossel_antes");
//                 setTimeout(() => {
//                     carrossel.classList.remove("carrossel_antes");
//                     carrossel.classList.add("carrossel_anima");
//                 }, 200);
//                 carrossel.innerHTML = `<img src="assets/hero/camadas/hero_fundo_5.webp" alt="Camada do fundo" class="fundo_5 fundo">`;
//                 cont = 5;
//                 m4.classList.remove("m_active");
//                 m5.classList.add("m_active");
//                 break;
//             case 5:
//                 carrossel.classList.remove("carrossel_anima");
//                 carrossel.classList.add("carrossel_antes");
//                 setTimeout(() => {
//                     carrossel.classList.remove("carrossel_antes");
//                     carrossel.classList.add("carrossel_anima");
//                 }, 200);
//                 carrossel.innerHTML = `<img src="assets/hero/camadas/hero_fundo_1.webp" alt="Camada do fundo" class="fundo_1 fundo">`;
//                 cont = 1;
//                 m5.classList.remove("m_active");
//                 m1.classList.add("m_active");
//                 break;
//         }

//     }, 8000);
// }

// carrossel();


// // animações com scroll

// gsap.from(".vaso", {
//     y: 600,
//     ease: "power3.out",

//     scrollTrigger: {
//         trigger: "#hero",
//         start: "top 80%",
//         scrub: 1
//     }
// });

// gsap.from(".hero_titulo", {
//     y: 300,
//     ease: "power3.out",

//     scrollTrigger: {
//         trigger: "#hero",
//         start: "top 80%",
//         scrub: 1
//     }
// });

// gsap.from(".hero_subtitulo", {
//     y: 150,
//     ease: "power3.out",

//     scrollTrigger: {
//         trigger: "#hero",
//         start: "top 80%",
//         scrub: 1
//     }
// });

// gsap.from(".mesa", {
//     y: 1200,
//     ease: "power3.out",

//     scrollTrigger: {
//         trigger: "#hero",
//         start: "top 80%",
//         scrub: 1
//     }
// });


// // menu mobile

// function menu_mobile() {
//     const cabecalho = document.getElementById("cabecalho");
//     const menu_botao = document.querySelector(".menu_botao");
//     const links = document.querySelectorAll("#cabecalho nav a");

//     function abrir_fechar(aberto) {
//         cabecalho.classList.toggle("menu_aberto", aberto);
//         menu_botao.setAttribute("aria-expanded", aberto);
//         menu_botao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
//     }

//     menu_botao.addEventListener("click", () => {
//         abrir_fechar(!cabecalho.classList.contains("menu_aberto"));
//     });

//     links.forEach((link) => {
//         link.addEventListener("click", () => abrir_fechar(false));
//     });

//     window.addEventListener("scroll", () => abrir_fechar(false));
//     window.addEventListener("resize", () => abrir_fechar(false));
// }

// menu_mobile();

// // animações gsap

// gsap.ticker.lagSmoothing(0);

// // textos

// function preencher_texto(seletor, gatilho, fim = "bottom 55%") {
//     SplitText.create(seletor, {
//         type: "words",
//         autoSplit: true,
//         onSplit(split) {
//             return gsap.fromTo(split.words, {
//                 opacity: 0.12
//             }, {
//                 opacity: 1,
//                 ease: "none",
//                 stagger: 0.15,

//                 scrollTrigger: {
//                     trigger: gatilho,
//                     start: "top 85%",
//                     end: fim,
//                     scrub: true
//                 }
//             });
//         }
//     });
// }

// // botões (o css deles tem transition, então desliga enquanto o gsap anima)

// function preparar_botoes(botoes) {
//     botoes.forEach((botao) => {
//         botao.style.transition = "none";
//     });
// }

// function liberar_botoes(botoes) {
//     botoes.forEach((botao) => {
//         gsap.set(botao, { clearProps: "transform,opacity" });
//         botao.style.transition = "";
//     });
// }

// // entrada da página

// function animar_entrada() {
//     const botao_login = document.querySelector(".login");
//     const botao_cad = document.querySelector(".cadastro");
//     const botao_car = document.querySelector(".car");
//     const pesq = document.querySelector(".pesquisa");
//     const botao_hero = document.querySelector(".hero_botao");

//     if (botao_login && botao_cad) {
//         preparar_botoes([botao_login, botao_hero, botao_cad]);
//     }else{
//         preparar_botoes([botao_hero]);
//     }

//     const entrada = gsap.timeline({
//         defaults: {
//             ease: "power4.out"
//         }
//     });

//     entrada
//         .from(".sol", { scale: 1.12, opacity: 0, duration: 2.4, ease: "power2.out" }, 0)
//         .from(".logo_caixa", { y: -30, opacity: 0, duration: 1 }, 0.2)
//         .from("#cabecalho nav li", { y: -30, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.3)
//         .from(botao_login, { y: -30, opacity: 0, duration: 1, onComplete: () => liberar_botoes([botao_login]) }, 0.7)
//         .from(botao_cad, { y: -30, opacity: 0, duration: 1.55, onComplete: () => liberar_botoes([botao_cad]) }, 0.7)
//         .from(botao_car, { y: -30, opacity: 0, duration: 1.75, onComplete: () => liberar_botoes([botao_car]) }, 0.7)
//         .from(pesq, { y: -30, opacity: 0, duration: 1.75, onComplete: () => liberar_botoes([pesq]) }, 0.7)
//         .from(botao_hero, { y: 40, opacity: 0, duration: 1, onComplete: () => liberar_botoes([botao_hero]) }, 1.4);

//     // título do hero letra por letra

//     SplitText.create(".hero_titulo", {
//         type: "chars,words",
//         autoSplit: true,
//         onSplit(split) {
//             gsap.set(".hero_titulo", { visibility: "visible" });

//             return gsap.from(split.chars, {
//                 yPercent: 90,
//                 rotate: 6,
//                 opacity: 0,
//                 transformOrigin: "0% 100%",
//                 duration: 1.2,
//                 delay: 0.5,
//                 ease: "back.out(1.6)",
//                 stagger: 0.03
//             });
//         }
//     });

//     SplitText.create(".hero_subtitulo", {
//         type: "lines",
//         autoSplit: true,
//         onSplit(split) {
//             gsap.set(".hero_subtitulo", { visibility: "visible" });

//             return gsap.from(split.lines, {
//                 y: 30,
//                 opacity: 0,
//                 duration: 1,
//                 delay: 1.1,
//                 ease: "power3.out",
//                 stagger: 0.1
//             });
//         }
//     });
// }

// // hero com scroll

// function animar_hero() {
//     gsap.to(".sol", {
//         yPercent: 12,
//         ease: "none",

//         scrollTrigger: {
//             trigger: "#hero",
//             start: "top top",
//             end: "bottom top",
//             scrub: true
//         }
//     });

//     gsap.to(".hero_container", {
//         opacity: 0,
//         ease: "none",

//         scrollTrigger: {
//             trigger: "#hero",
//             start: "top top",
//             end: "50% top",
//             scrub: true
//         }
//     });
// }

// // sobre: cards sobem em sequência com um brilho suave

// function animar_sobre() {
//     gsap.from("#sobre .card", {
//         y: 70,
//         scale: 0.94,
//         opacity: 0,
//         duration: 1.1,
//         ease: "power4.out",
//         stagger: 0.1,

//         scrollTrigger: {
//             trigger: "#sobre",
//             start: "top 85%",
//             once: true
//         }
//     });
// }

// // prop: texto acende palavra por palavra e as fotos "abrem" com o scroll

// function animar_prop() {
//     preencher_texto("#prop h1", "#prop h1");
//     preencher_texto("#prop .text h4", "#prop .text h4", "bottom 60%");

//     const cartoes = gsap.utils.toArray("#prop .cards .card");

//     cartoes.forEach((cartao) => {
//         const imagem = cartao.querySelector("img");
//         const legenda = cartao.querySelector("h4");

//         const abrir = gsap.timeline({
//             scrollTrigger: {
//                 trigger: cartao,
//                 start: "top 92%",
//                 end: "top 35%",
//                 scrub: 1
//             }
//         });

//         abrir
//             .fromTo(imagem, {
//                 clipPath: "inset(14% 10% 14% 10% round 2.5em)",
//                 scale: 1.2
//             }, {
//                 clipPath: "inset(0% 0% 0% 0% round 0.5em)",
//                 scale: 1,
//                 duration: 1,
//                 ease: "power2.out"
//             }, 0)
//             .fromTo(legenda, {
//                 y: 30,
//                 opacity: 0
//             }, {
//                 y: 0,
//                 opacity: 1,
//                 duration: 0.6,
//                 ease: "power2.out"
//             }, 0.4);

//         // depois de aberto, o card se inclina para trás enquanto sai da tela

//         gsap.set(cartao, {
//             transformPerspective: 1000,
//             transformOrigin: "50% 50%"
//         });

//         gsap.fromTo(cartao, {
//             rotateX: 0,
//             scale: 1,
//             opacity: 1
//         }, {
//             rotateX: 14,
//             scale: 0.94,
//             opacity: 0.6,
//             ease: "none",

//             scrollTrigger: {
//                 trigger: cartao,
//                 start: "top 35%",
//                 end: "bottom top",
//                 scrub: true
//             }
//         });
//     });
// }

// // rodape

// function animar_rodape() {
//     gsap.from("#rodape .link", {
//         y: 40,
//         opacity: 0,
//         duration: 1,
//         ease: "power3.out",
//         stagger: 0.07,

//         scrollTrigger: {
//             trigger: "#rodape",
//             start: "top 90%",
//             once: true
//         }
//     });
// }

// // preloader

// function animar_preloader() {
//     const preloader = document.querySelector("#preloader");
//     const numero = document.querySelector(".preloader_numero");
//     const contador = { valor: 0 };

//     // trava o scroll enquanto carrega

//     history.scrollRestoration = "manual";
//     window.scrollTo(0, 0);
//     document.documentElement.style.overflow = "hidden";

//     // espera a página carregar, mas nunca mais que 6 segundos

//     const pagina_carregada = new Promise((resolve) => {
//         if (document.readyState === "complete") {
//             resolve();
//         } else {
//             window.addEventListener("load", resolve);
//         }

//         setTimeout(resolve, 6000);
//     });

//     const letras = [".letra_v", ".letra_a", ".letra_l", ".letra_folha"];
//     const extras = ".letra_plantios, .letra_tm";

//     gsap.set(letras, { y: 1100 });
//     gsap.set(extras, { opacity: 0, y: 60 });

//     const carregando = gsap.timeline({
//         defaults: {
//             ease: "power4.out"
//         }
//     });

//     carregando

//         // cada letra sobe em um momento
//         .to(".letra_v", { y: 0, duration: 1.3 }, 0)
//         .to(".letra_a", { y: 0, duration: 1.3 }, 0.2)
//         .to(".letra_l", { y: 0, duration: 1.3 }, 0.4)
//         .to(".letra_folha", { y: 0, duration: 1.3 }, 0.65)
//         .to(extras, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: "power3.out" }, 1.2)

//         // contador e barra
//         .to(contador, {
//             valor: 90,
//             duration: 2.4,
//             ease: "power2.out",
//             onUpdate: () => {
//                 numero.textContent = Math.round(contador.valor);
//             }
//         }, 0)
//         .to(".preloader_barra", { scaleX: 0.9, duration: 2.4, ease: "power2.out" }, 0)

//         // onda: as letras sobem e descem em ordem diferente da entrada
//         .to([".letra_folha", ".letra_l", ".letra_v", ".letra_a"], {
//             y: -70,
//             duration: 0.5,
//             ease: "sine.inOut",
//             yoyo: true,
//             repeat: 1,
//             stagger: 0.16
//         }, 1.7)

//         // segura aqui até a página terminar de carregar
//         .addLabel("espera", 2.6)
//         .add(() => {
//             carregando.pause();
//             pagina_carregada.then(() => carregando.play());
//         }, "espera")

//         .to(contador, {
//             valor: 100,
//             duration: 0.4,
//             ease: "none",
//             onUpdate: () => {
//                 numero.textContent = Math.round(contador.valor);
//             }
//         }, "espera+=0.01")
//         .to(".preloader_barra", { scaleX: 1, duration: 0.4, ease: "none" }, "espera+=0.01")

//         // as letras descem uma de cada vez
//         .to(letras, {
//             y: 1100,
//             duration: 0.8,
//             ease: "power3.in",
//             stagger: { each: 0.12, from: "end" }
//         }, "espera+=0.6")
//         .to(extras, { opacity: 0, y: 60, duration: 0.5, ease: "power2.in" }, "espera+=0.6")
//         .to(".preloader_rodape", { opacity: 0, duration: 0.4 }, "espera+=0.9")

//         // cortina sobe e o site entra
//         .addLabel("saida", ">-0.1")
//         .fromTo(preloader, {
//             borderBottomLeftRadius: "0% 0vh",
//             borderBottomRightRadius: "0% 0vh"
//         }, {
//             yPercent: -100,
//             borderBottomLeftRadius: "50% 14vh",
//             borderBottomRightRadius: "50% 14vh",
//             duration: 1.1,
//             ease: "power4.inOut",
//             onStart: () => {
//                 animar_entrada();
//             },
//             onComplete: () => {
//                 gsap.set(preloader, { display: "none" });
//                 document.documentElement.style.overflow = "";
//                 ScrollTrigger.refresh();
//             }
//         }, "saida");
// }

// // só anima se a pessoa não pediu menos movimento no sistema

// const movimento = gsap.matchMedia();

// movimento.add("(prefers-reduced-motion: no-preference)", () => {
//     animar_preloader();
//     animar_hero();
//     animar_sobre();
//     animar_prop();
//     animar_rodape();
// });

// // recalcula as posições depois que imagens e fontes carregam

// window.addEventListener("load", () => {
//     ScrollTrigger.refresh();
// });

// document.fonts.ready.then(() => {
//     ScrollTrigger.refresh();
// });

const login_btn = document.querySelector(".login");

if (login_btn) {
    login_btn.addEventListener("click", () => {
        window.location.href = 'login.php';
    })
}

const cadastro_btn = document.querySelector(".cadastro");

if (cadastro_btn) {
    cadastro_btn.addEventListener("click", () => {
        window.location.href = 'cadastro.php';
    })
}

// const btn_perfil = document.querySelector(".perfil");
// const modal_perfil = document.querySelector(".modal_perfil");
// const btn_fechar_prefil = document.querySelector(".fechar_perfil");
// let modal_perfil_aberto = false;

// btn_perfil.addEventListener("click", () => {
//     modal_perfil.style.display = 'flex';
//     setTimeout(() => {
//         modal_perfil.style.opacity = '1';
//         modal_perfil_aberto = true;
//     }, 200);
// })

// btn_fechar_prefil.addEventListener("click", () => {
//     modal_perfil.style.opacity = '0';
//     setTimeout(() => {
//         modal_perfil.style.display = 'none';
//         modal_perfil_aberto = false;
//     }, 200);
// });