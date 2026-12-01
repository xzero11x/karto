import { n as e, r as t, s as n } from "./palette-BH1tQ9e3.js";
import "maplibre-gl/dist/maplibre-gl.css";
import { useCallback as r, useEffect as i, useMemo as a, useRef as o, useState as s } from "react";
import { Box as c, Building2 as l, Check as u, ChevronDown as d, Compass as f, Crosshair as p, Layers as m, Maximize2 as h, Minus as g, Orbit as _, Plus as v, X as y } from "lucide-react";
import { Fragment as b, jsx as x, jsxs as S } from "react/jsx-runtime";
import * as C from "@radix-ui/react-dropdown-menu";
// src/componentes/controles.tsx
function ee({ ciudad: e, mapa: t, vista: n, onVista: r, modo3d: i, onModo3d: a }) {
	let o = !t;
	return /* @__PURE__ */ S("div", {
		className: "bagis-controls",
		role: "toolbar",
		"aria-label": "Navegación del mapa",
		children: [
			/* @__PURE__ */ x("button", {
				type: "button",
				"aria-label": "Acercar",
				title: "Acercar",
				disabled: o,
				onClick: () => t?.zoomIn({ duration: 350 }),
				children: /* @__PURE__ */ x(v, { size: 18 })
			}),
			/* @__PURE__ */ x("button", {
				type: "button",
				"aria-label": "Alejar",
				title: "Alejar",
				disabled: o,
				onClick: () => t?.zoomOut({ duration: 350 }),
				children: /* @__PURE__ */ x(g, { size: 18 })
			}),
			/* @__PURE__ */ x("span", {
				className: "bagis-controls-sep",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ x("button", {
				type: "button",
				"aria-label": `Centrar en ${e.nombre}`,
				title: `Centrar en ${e.nombre}`,
				disabled: o,
				onClick: () => t?.flyTo({
					center: e.centro,
					zoom: 16.2,
					duration: 900,
					essential: !0
				}),
				children: /* @__PURE__ */ x(p, { size: 18 })
			}),
			/* @__PURE__ */ x("button", {
				type: "button",
				"aria-label": "Ver la extensión urbana",
				title: "Ver la extensión urbana",
				disabled: o,
				onClick: () => t?.fitBounds(e.extensionUrbana, {
					padding: 24,
					duration: 900
				}),
				children: /* @__PURE__ */ x(h, { size: 17 })
			}),
			/* @__PURE__ */ x("button", {
				type: "button",
				"aria-label": "Norte arriba",
				title: "Norte arriba",
				disabled: o,
				onClick: () => t?.easeTo({
					bearing: 0,
					duration: 600
				}),
				children: /* @__PURE__ */ x(f, { size: 18 })
			}),
			/* @__PURE__ */ x("span", {
				className: "bagis-controls-sep",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ S("button", {
				type: "button",
				className: "bagis-controls-3d",
				"aria-pressed": n === "2.5d",
				"aria-label": "Vista 2.5D",
				title: "Vista 2.5D · inclinación fija, se puede girar",
				disabled: o,
				onClick: () => r(n === "2.5d" ? "2d" : "2.5d"),
				children: [/* @__PURE__ */ x(c, { size: 16 }), /* @__PURE__ */ x("span", { children: "2.5D" })]
			}),
			/* @__PURE__ */ S("button", {
				type: "button",
				className: "bagis-controls-3d",
				"aria-pressed": n === "3d",
				"aria-label": "Vista 3D libre",
				title: "Vista 3D libre · clic derecho o Ctrl + arrastrar para girar e inclinar",
				disabled: o,
				onClick: () => r(n === "3d" ? "2d" : "3d"),
				children: [/* @__PURE__ */ x(_, { size: 16 }), /* @__PURE__ */ x("span", { children: "3D" })]
			}),
			e.ciudad3d && /* @__PURE__ */ S("button", {
				type: "button",
				className: "bagis-controls-3d",
				"data-testid": "bagis-modo-ciudad",
				"aria-pressed": i === "ciudad",
				"aria-label": "Ciudad 3D detallada",
				title: i === "ciudad" ? "Ciudad 3D detallada: techos, fachadas, árboles y suelo. Clic para volver a volúmenes simples" : "Ciudad 3D detallada: techos, fachadas, árboles y suelo",
				disabled: o,
				onClick: () => {
					let e = i === "ciudad" ? "clasico" : "ciudad";
					a(e), e === "ciudad" && n === "2d" && r("3d");
				},
				children: [/* @__PURE__ */ x(l, { size: 16 }), /* @__PURE__ */ x("span", { children: "Ciudad" })]
			})
		]
	});
}
// src/componentes/ficha.tsx
var w = {
	edificio: "Edificación",
	edificio_complemento: "Edificación complementaria",
	red_vial: "Vía",
	conector: "Intersección",
	lugar: "Lugar",
	uso_suelo: "Uso del suelo",
	equipamiento: "Equipamiento",
	manzana: "Manzana",
	agua: "Agua",
	terreno: "Terreno"
}, T = {
	nombre: "Nombre",
	clase: "Clase",
	subtipo: "Subtipo",
	categoria: "Categoría",
	area_m2: "Área",
	altura_m: "Altura",
	tipo: "Origen de la altura",
	fuente: "Fuente",
	confianza: "Confianza",
	origen_altura: "Origen de la altura",
	ancho: "Ancho de calzada",
	paramento_izq: "Fachada izquierda (del eje)",
	paramento_der: "Fachada derecha (del eje)"
}, E = {
	townhall: "municipalidad",
	place_of_worship: "templo",
	hospital: "hospital",
	clinic: "clínica",
	police: "comisaría",
	marketplace: "mercado",
	school: "colegio",
	college: "instituto",
	university: "universidad",
	bus_station: "terminal terrestre",
	bank: "banco",
	stadium: "estadio",
	cemetery: "cementerio",
	swimming_pool: "piscina",
	sports_centre: "centro deportivo",
	pitch: "cancha",
	park: "parque"
}, D = /* @__PURE__ */ new Set([
	"altura_m",
	"ancho",
	"paramento_izq",
	"paramento_der"
]);
function O(e, t) {
	return e === "area_m2" ? `${Number(t).toLocaleString("es-PE")} m²` : D.has(e) ? `${Number(t).toLocaleString("es-PE")} m` : e === "clase" && typeof t == "string" && t in E ? E[t] : String(t).replaceAll("_", " ");
}
function k({ seleccion: e, onCerrar: t }) {
	let n = Object.entries(e.propiedades).filter(([e, t]) => e in T && t !== null && t !== "" && t !== void 0), r = e.propiedades.nombre;
	return /* @__PURE__ */ S("aside", {
		className: "bagis-info",
		"aria-label": w[e.tabla],
		children: [/* @__PURE__ */ S("header", { children: [/* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("p", {
			className: "bagis-info-eyebrow",
			children: w[e.tabla]
		}), /* @__PURE__ */ x("h2", { children: typeof r == "string" && r ? r : "Sin nombre" })] }), /* @__PURE__ */ x("button", {
			type: "button",
			"aria-label": "Cerrar ficha",
			onClick: t,
			children: /* @__PURE__ */ x(y, { size: 18 })
		})] }), /* @__PURE__ */ S("dl", { children: [n.filter(([e]) => e !== "nombre").map(([e, t]) => /* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("dt", { children: T[e] }), /* @__PURE__ */ x("dd", { children: O(e, t) })] }, e)), /* @__PURE__ */ S("div", { children: [/* @__PURE__ */ x("dt", { children: "Identificador" }), /* @__PURE__ */ x("dd", {
			className: "bagis-info-id",
			children: e.id
		})] })] })]
	});
}
// src/mapa/themes.ts
var te = {
	fondo: "#eaece8",
	terreno: "#eaece8",
	verde: "#cfe6c4",
	verdeBorde: "#a6cc9a",
	deporte: "#bfe3cc",
	cementerio: "#d4e0cd",
	educacion: "#e7defa",
	salud: "#fadbdb",
	residencial: "#e6e8e3",
	agua: "#b4d7ee",
	aguaLinea: "#8cc0e0",
	aguaTexto: "#3b7ca5",
	edificioChico: "#e6e3dc",
	edificio: "#dcd8cf",
	edificioGrande: "#d0ccc2",
	edificioMax: "#c2bdb1",
	edificioBorde: "#a7a193",
	edificioSombra: "#8b8576",
	viaBorde: "#c2c5bf",
	viaBordeMayor: "#d3b46f",
	troncal: "#fdd48a",
	principal: "#fff0c4",
	secundaria: "#ffffff",
	local: "#ffffff",
	sendero: "#b7aa92",
	senderoClaro: "#ebe5d6",
	texto: "#363c40",
	textoSecundario: "#5a6468",
	rutaTexto: "#8b6a22",
	lugar: "#7b8a91",
	poiComida: "#e8743b",
	poiHospedaje: "#8b5cf6",
	poiEducacion: "#2f7de1",
	poiSalud: "#e5484d",
	poiComercio: "#0e9f9f",
	poiCultura: "#a4693a",
	poiOcio: "#2e9d57",
	poiServicio: "#5b6b95",
	poiOtro: "#7b8a91",
	seleccion: "#0b66f5",
	halo: "#ffffff",
	simulada: "#efece5",
	volumenBajo: "#e3ebe8",
	volumenMedio: "#cfdeda",
	volumenAlto: "#aecbc4",
	volumenMaximo: "#86b0a6",
	sombra: "#5f665f",
	luz: "#ffffff",
	cielo: "#bcd9ee",
	horizonte: "#eef1ee",
	opacidadEdificio: .95,
	opacidadVolumen: 1,
	cobBosque: "#cfe2c0",
	cobCultivo: "#e2ecc8",
	cobPasto: "#dbe8cc",
	cobMatorral: "#d6e3c6",
	cobDesnudo: "#e8e4da",
	cobHumedal: "#cfe5e3",
	arbol: "#9cc48a",
	arbolBorde: "#7fa86e",
	arbolSombra: "#5c6b58",
	ejeVia: "#ffffff",
	ejeViaPrincipal: "#f2c94c",
	techosColor: !1,
	noche: 0,
	saturacion: .75
}, A = [
	"bagua",
	"positron",
	"bright",
	"liberty",
	"dark",
	"fjord",
	"mono"
], ne = "positron", j = (e, t) => ({
	label: e,
	palette: {
		...te,
		...t
	}
}), M = {
	bagua: j("Color", {
		fondo: "#dccaa6",
		terreno: "#dccaa6",
		residencial: "#e4d5b8",
		verde: "#b2d98e",
		verdeBorde: "#86bf65",
		deporte: "#9bd69a",
		cementerio: "#c1d7ad",
		educacion: "#e4d3f5",
		salud: "#f7cccc",
		agua: "#8fb0ad",
		aguaLinea: "#6f9894",
		aguaTexto: "#2f5f5b",
		edificioBorde: "#7d6f60",
		edificioSombra: "#5e5a4c",
		viaBorde: "#eee8d8",
		viaBordeMayor: "#e9e1cc",
		troncal: "#62686e",
		principal: "#71777d",
		secundaria: "#868b90",
		local: "#d7d4cb",
		cobBosque: "#7b8a52",
		cobCultivo: "#9fcb5c",
		cobPasto: "#c6bf86",
		cobMatorral: "#b2a674",
		cobDesnudo: "#d2ac80",
		cobHumedal: "#86b59f",
		arbol: "#3f6a2b",
		arbolBorde: "#2c4f1e",
		arbolSombra: "#2b2a1c",
		sendero: "#b98f62",
		senderoClaro: "#efdcbc",
		texto: "#2c3134",
		textoSecundario: "#565b52",
		rutaTexto: "#97560f",
		seleccion: "#0b66f5",
		sombra: "#4d5246",
		cielo: "#5aa9e6",
		horizonte: "#c6dbe8",
		techosColor: !0,
		saturacion: 1
	}),
	positron: j("Positron", {}),
	bright: j("Bright", {
		fondo: "#f8f4eb",
		terreno: "#f8f4eb",
		residencial: "#f0ece2",
		verde: "#cfe3b4",
		verdeBorde: "#a9c88b",
		cementerio: "#d5dfc5",
		educacion: "#eee1ef",
		salud: "#f3dcdc",
		agua: "#9fc9e2",
		aguaLinea: "#7eb4d6",
		aguaTexto: "#4b7b9b",
		edificioChico: "#e8dfd0",
		edificio: "#ded4c4",
		edificioGrande: "#d0c3b1",
		edificioMax: "#c0b29d",
		viaBordeMayor: "#d9a560",
		edificioBorde: "#bcae99",
		viaBorde: "#d0bda4",
		troncal: "#f2b968",
		principal: "#f6d48c",
		secundaria: "#fff1c3",
		local: "#ffffff",
		sendero: "#c4b291",
		senderoClaro: "#f0e6d1",
		texto: "#5e5145",
		textoSecundario: "#8a6954",
		rutaTexto: "#997136",
		lugar: "#bb8660",
		seleccion: "#bd622d",
		edificioSombra: "#a3927a",
		simulada: "#f3ecdf",
		volumenBajo: "#ecdcbd",
		volumenMedio: "#e3c48e",
		volumenAlto: "#d9a566",
		volumenMaximo: "#c47f45",
		sombra: "#6d5a44",
		luz: "#ffffff",
		cielo: "#a9d4f0",
		horizonte: "#f8f1e2",
		saturacion: .95
	}),
	liberty: j("Liberty", {
		fondo: "#f2eee3",
		terreno: "#f2eee3",
		residencial: "#ebe6d8",
		verde: "#b8dc9f",
		verdeBorde: "#8ebd78",
		deporte: "#a6dcb0",
		cementerio: "#bdd7ac",
		educacion: "#e6d3f4",
		salud: "#f6cfcf",
		agua: "#98cff0",
		aguaLinea: "#66b6e3",
		aguaTexto: "#2a7bab",
		edificioChico: "#e6decf",
		edificio: "#ddd1bc",
		edificioGrande: "#d3c3a6",
		edificioMax: "#c8b48f",
		edificioBorde: "#a8957a",
		edificioSombra: "#9c8e76",
		viaBorde: "#c9bda3",
		viaBordeMayor: "#c98a36",
		troncal: "#f7a24a",
		principal: "#fbc968",
		secundaria: "#fde9ac",
		local: "#ffffff",
		sendero: "#a7967a",
		senderoClaro: "#ece0c6",
		texto: "#443d33",
		textoSecundario: "#675f52",
		rutaTexto: "#9a6a1d",
		lugar: "#8f7d63",
		poiOtro: "#8f7d63",
		seleccion: "#0e8f7c",
		simulada: "#f1ece1",
		volumenBajo: "#e2e6d2",
		volumenMedio: "#bcd3b6",
		volumenAlto: "#8ab7a0",
		volumenMaximo: "#55938a",
		sombra: "#625c4c",
		luz: "#ffffff",
		cielo: "#a8d2ee",
		horizonte: "#f5f0e4",
		saturacion: .9
	}),
	dark: j("Dark", {
		fondo: "#0f151c",
		terreno: "#0f151c",
		residencial: "#131a22",
		verde: "#16382d",
		verdeBorde: "#24574a",
		deporte: "#1a4a39",
		cementerio: "#1d322b",
		educacion: "#29274f",
		salud: "#4a2435",
		agua: "#0c3a5e",
		aguaLinea: "#1d6fa0",
		aguaTexto: "#84c4ec",
		edificioChico: "#1d2836",
		edificio: "#263243",
		edificioGrande: "#303f54",
		edificioMax: "#3a4c66",
		edificioBorde: "#4a6080",
		edificioSombra: "#04070a",
		viaBorde: "#080c11",
		viaBordeMayor: "#080c11",
		troncal: "#f2b35d",
		principal: "#d3dce4",
		secundaria: "#a3b4c3",
		local: "#6a7e91",
		sendero: "#5a6d78",
		senderoClaro: "#3e515b",
		texto: "#e3eaf0",
		textoSecundario: "#aebdc9",
		rutaTexto: "#f0c47f",
		lugar: "#8fb1c0",
		poiComida: "#ff9a62",
		poiHospedaje: "#b79bff",
		poiEducacion: "#62a8ff",
		poiSalud: "#ff7a80",
		poiComercio: "#3fd0cf",
		poiCultura: "#d9a06a",
		poiOcio: "#58d68d",
		poiServicio: "#8fa0d6",
		poiOtro: "#8fb1c0",
		seleccion: "#4fe3c8",
		halo: "#0f151c",
		simulada: "#4a5661",
		volumenBajo: "#3f5f68",
		volumenMedio: "#4a8482",
		volumenAlto: "#62b3a4",
		volumenMaximo: "#9fe0c9",
		sombra: "#04070a",
		luz: "#dfeaf7",
		cielo: "#070d14",
		horizonte: "#22364a",
		cobBosque: "#133126",
		cobCultivo: "#1a3824",
		cobPasto: "#173323",
		cobMatorral: "#152f20",
		cobDesnudo: "#22292b",
		cobHumedal: "#113436",
		arbol: "#1d5a39",
		arbolBorde: "#113b25",
		arbolSombra: "#000000",
		ejeVia: "#cfd8df",
		noche: 1,
		saturacion: .8
	}),
	fjord: j("Fjord", {
		fondo: "#eaf0f2",
		terreno: "#eaf0f2",
		residencial: "#e3e9eb",
		verde: "#c3d9d1",
		verdeBorde: "#9dbfb2",
		cementerio: "#cbdad4",
		educacion: "#e0e4ef",
		salud: "#eee0e3",
		agua: "#8fb8cc",
		aguaLinea: "#6b9eb8",
		aguaTexto: "#4a7c97",
		edificioChico: "#dde7e9",
		edificio: "#d4dfe1",
		edificioGrande: "#c3d0d4",
		edificioMax: "#b0c2c8",
		viaBordeMayor: "#c8bf98",
		edificioBorde: "#a8bfc6",
		viaBorde: "#bacbd0",
		troncal: "#e5dfc4",
		principal: "#f1ead5",
		secundaria: "#f8f5e9",
		local: "#ffffff",
		sendero: "#9db3ad",
		senderoClaro: "#dce7df",
		texto: "#49616e",
		textoSecundario: "#5c7986",
		rutaTexto: "#70858b",
		lugar: "#6d9899",
		seleccion: "#267e91",
		edificioSombra: "#8fa5ac",
		simulada: "#eef2f2",
		volumenBajo: "#d5e6e8",
		volumenMedio: "#a8cdd2",
		volumenAlto: "#74abb6",
		volumenMaximo: "#40849a",
		sombra: "#4b6068",
		luz: "#ffffff",
		cielo: "#a9cfe6",
		horizonte: "#e8f0f3",
		saturacion: .5
	}),
	mono: j("Monocromo", {
		fondo: "#f5f5f5",
		terreno: "#f5f5f5",
		residencial: "#efefef",
		verde: "#e2e2e2",
		verdeBorde: "#c6c6c6",
		deporte: "#dcdcdc",
		cementerio: "#e4e4e4",
		educacion: "#e8e8e8",
		salud: "#eaeaea",
		agua: "#d2d2d2",
		aguaLinea: "#b4b4b4",
		aguaTexto: "#585858",
		edificioChico: "#c4c4c4",
		edificio: "#b2b2b2",
		edificioGrande: "#9e9e9e",
		edificioMax: "#878787",
		edificioBorde: "#5e5e5e",
		edificioSombra: "#8a8a8a",
		viaBorde: "#cdcdcd",
		viaBordeMayor: "#8c8c8c",
		troncal: "#ffffff",
		principal: "#ffffff",
		secundaria: "#ffffff",
		local: "#ffffff",
		sendero: "#a6a6a6",
		senderoClaro: "#e4e4e4",
		texto: "#1c1c1c",
		textoSecundario: "#4a4a4a",
		rutaTexto: "#555555",
		lugar: "#3a3a3a",
		poiComida: "#1a1a1a",
		poiHospedaje: "#3c3c3c",
		poiEducacion: "#565656",
		poiSalud: "#000000",
		poiComercio: "#707070",
		poiCultura: "#2a2a2a",
		poiOcio: "#484848",
		poiServicio: "#626262",
		poiOtro: "#7c7c7c",
		seleccion: "#000000",
		halo: "#ffffff",
		simulada: "#e6e6e6",
		volumenBajo: "#dedede",
		volumenMedio: "#c2c2c2",
		volumenAlto: "#9c9c9c",
		volumenMaximo: "#6c6c6c",
		sombra: "#3a3a3a",
		luz: "#ffffff",
		cielo: "#e8e8e8",
		horizonte: "#f6f6f6",
		opacidadEdificio: .62,
		opacidadVolumen: .72,
		cobBosque: "#dadada",
		cobCultivo: "#e6e6e6",
		cobPasto: "#e2e2e2",
		cobMatorral: "#dedede",
		cobDesnudo: "#ececec",
		cobHumedal: "#e0e0e0",
		arbol: "#a8a8a8",
		arbolBorde: "#8a8a8a",
		arbolSombra: "#777777",
		ejeViaPrincipal: "#ffffff",
		saturacion: 0
	})
};
// src/componentes/leyenda.tsx
function N({ tema: n, vista: r, ciudad3d: i }) {
	let a = M[n].palette, o = a.techosColor ? [
		0,
		7,
		1,
		4,
		3,
		2,
		8
	].map((n) => ({
		label: t[n],
		color: e[n]
	})) : [{
		label: "Edificaciones",
		color: a.edificio
	}], s = [
		{
			title: a.techosColor ? "Techos" : "Edificios",
			items: o
		},
		{
			title: "Vías",
			items: [
				{
					label: "Carretera",
					color: a.troncal,
					shape: "line"
				},
				{
					label: "Avenida",
					color: a.principal,
					shape: "line"
				},
				{
					label: "Calle",
					color: a.local,
					shape: "line"
				}
			]
		},
		{
			title: "Áreas",
			items: [
				{
					label: "Árboles",
					color: a.arbol,
					shape: "dot"
				},
				{
					label: "Bosque",
					color: a.cobBosque
				},
				{
					label: "Cultivos y arrozales",
					color: a.cobCultivo
				},
				{
					label: "Parques",
					color: a.verde
				},
				{
					label: "Canchas",
					color: a.deporte
				},
				{
					label: "Colegios",
					color: a.educacion
				},
				{
					label: "Salud",
					color: a.salud
				},
				{
					label: "Ríos",
					color: a.agua
				}
			]
		},
		{
			title: "Lugares",
			items: [
				{
					label: "Comida",
					color: a.poiComida,
					shape: "dot"
				},
				{
					label: "Comercio",
					color: a.poiComercio,
					shape: "dot"
				},
				{
					label: "Salud",
					color: a.poiSalud,
					shape: "dot"
				},
				{
					label: "Educación",
					color: a.poiEducacion,
					shape: "dot"
				},
				{
					label: "Hospedaje",
					color: a.poiHospedaje,
					shape: "dot"
				},
				{
					label: "Iglesias y cultura",
					color: a.poiCultura,
					shape: "dot"
				},
				{
					label: "Ocio y deporte",
					color: a.poiOcio,
					shape: "dot"
				},
				{
					label: "Servicios públicos",
					color: a.poiServicio,
					shape: "dot"
				}
			]
		}
	];
	return /* @__PURE__ */ S("details", {
		className: "bagis-legend",
		"data-testid": "bagis-leyenda",
		children: [/* @__PURE__ */ x("summary", { children: "Leyenda" }), /* @__PURE__ */ S("div", {
			className: "bagis-legend-body",
			children: [s.map((e) => /* @__PURE__ */ S("section", { children: [/* @__PURE__ */ x("h3", { children: e.title }), /* @__PURE__ */ x("ul", { children: e.items.map((e) => /* @__PURE__ */ S("li", { children: [/* @__PURE__ */ x("span", {
				className: `bagis-legend-swatch bagis-legend-${e.shape ?? "area"}`,
				style: { background: e.color },
				"aria-hidden": "true"
			}), e.label] }, e.label)) })] }, e.title)), r !== "2d" && i && /* @__PURE__ */ x("p", {
				className: "bagis-legend-note",
				children: "Techos y paredes según el Censo 2017 (INEI) para las viviendas urbanas de Bagua: calamina o fibrocemento 67 %, concreto 29 %; ladrillo 49 %, adobe 45 %, quincha 4 %. Una y dos plantas. Árboles por satélite (Meta y WRI). Calles sin pavimentar, plazas, parques, estadio y canchas según OpenStreetMap; el resto del suelo varía por sector. La casa concreta, los postes, las bancas, las señales y los vehículos son representativos, no un levantamiento."
			})]
		})]
	});
}
// src/componentes/selector-estilo.tsx
function re({ tema: e, onCambio: t }) {
	return /* @__PURE__ */ S(C.Root, { children: [/* @__PURE__ */ S(C.Trigger, {
		className: "bagis-style-trigger",
		"aria-label": `Estilo del mapa: ${M[e].label}`,
		children: [
			/* @__PURE__ */ x(m, {
				size: 16,
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ x("span", { children: M[e].label }),
			/* @__PURE__ */ x(d, {
				size: 14,
				"aria-hidden": "true"
			})
		]
	}), /* @__PURE__ */ x(C.Portal, { children: /* @__PURE__ */ S(C.Content, {
		className: "bagis-style-menu",
		align: "start",
		sideOffset: 8,
		collisionPadding: 12,
		children: [
			/* @__PURE__ */ x(C.Label, {
				className: "bagis-style-label",
				children: "Apariencia del mapa"
			}),
			/* @__PURE__ */ x(C.RadioGroup, {
				value: e,
				onValueChange: (e) => t(e),
				children: A.map((e) => /* @__PURE__ */ S(C.RadioItem, {
					className: "bagis-style-option",
					value: e,
					children: [
						/* @__PURE__ */ x("span", {
							className: `bagis-style-swatch bagis-swatch-${e}`,
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ x("span", { children: M[e].label }),
						/* @__PURE__ */ x(C.ItemIndicator, {
							className: "bagis-style-check",
							children: /* @__PURE__ */ x(u, { size: 16 })
						})
					]
				}, e))
			}),
			/* @__PURE__ */ x("p", {
				className: "bagis-style-note",
				children: "Overture Maps · cambia solo la apariencia"
			})
		]
	}) })] });
}
// src/config.ts
var ie = "/bagis/", ae = "bagua";
function P(e, t = ie) {
	let n = t.endsWith("/") ? t : `${t}/`;
	return new URL(`${n}${e}`, window.location.href).toString();
}
var oe = (e) => e ? `pmtiles://${P(`${e.ciudad.id}/teselas.pmtiles`, e.datos)}?v=${e.ciudad.revisionTeselas}` : `pmtiles://${P(`${ae}/teselas.pmtiles`)}`, se = (e) => `${P("fuentes", e?.datos)}/{fontstack}/{range}.${e?.ciudad.teselas ? "bin" : "pbf"}`, F = (e) => P("maplibre-gl-worker.mjs", e), ce = (e) => e?.ciudad.atribucion ?? "© <a href=\"https://overturemaps.org\" target=\"_blank\" rel=\"noreferrer\">Overture Maps Foundation</a> · © OpenStreetMap (ODbL)", I = /* @__PURE__ */ new Map();
function le(e) {
	return I.has(e) || I.set(e, fetch(e).then((t) => {
		if (!t.ok) throw Error(`No se pudo leer ${e}`);
		return t.json();
	})), I.get(e);
}
function L(e, t = !0) {
	let [n, r] = s({
		error: !1,
		cargando: t
	}), [a, o] = s(0);
	return i(() => {
		if (!t) return;
		let n = !0;
		return r((e) => ({
			...e,
			cargando: !0,
			error: !1
		})), le(e).then((e) => n && r({
			datos: e,
			error: !1,
			cargando: !1
		})).catch(() => {
			I.delete(e), n && r({
				error: !0,
				cargando: !1
			});
		}), () => {
			n = !1;
		};
	}, [
		e,
		t,
		a
	]), {
		...n,
		reintentar: () => o((e) => e + 1)
	};
}
var R = (e, t, n) => P(`${t}/${n}`, e), ue = (e, t) => L(R(e, t, "ciudad.json")), de = (e, t, n) => L(R(e, t, "alturas.geojson"), n), fe = (e, t) => L(R(e, t, "correcciones.json")), z = !1, pe = !1;
async function B(e) {
	let [t, n] = await Promise.all([import("maplibre-gl"), import("pmtiles")]);
	if (!pe) {
		t.setWorkerUrl(e);
		let n = typeof navigator > "u" ? 4 : navigator.hardwareConcurrency || 4;
		t.setWorkerCount(Math.min(3, Math.max(2, Math.floor(n / 2)))), pe = !0;
	}
	return z ||= (t.addProtocol("pmtiles", new n.Protocol().tile), !0), t;
}
// src/mapa/style.ts
var V = "overture", H = (e, t, n) => [
	"interpolate",
	["exponential", 1.6],
	["zoom"],
	12,
	e,
	14,
	t,
	18,
	n
], U = 20, W = 2 ** 16 / 77892, G = [
	{
		clases: [
			"motorway",
			"trunk",
			"primary"
		],
		z12: 1.8,
		z14: 4.5,
		metros: 9,
		rango: 4
	},
	{
		clases: ["secondary", "tertiary"],
		z12: 1.3,
		z14: 3.4,
		metros: 7.5,
		rango: 3
	},
	{
		clases: [
			"residential",
			"unclassified",
			"unknown"
		],
		z12: .7,
		z14: 2.6,
		metros: 6,
		rango: 2
	},
	{
		clases: ["service", "living_street"],
		z12: .4,
		z14: 1.3,
		metros: 4,
		rango: 1
	},
	{
		clases: [
			"footway",
			"path",
			"track",
			"steps",
			"pedestrian",
			"cycleway"
		],
		z12: .4,
		z14: .8,
		metros: 2,
		rango: 0
	}
], K = (e) => [
	"match",
	["get", "clase"],
	...G.flatMap((t) => [[...t.clases], e(t)]),
	e(G[2])
], q = [
	"==",
	["get", "doble_calzada"],
	1
], me = [
	"max",
	3,
	[
		"min",
		K((e) => e.metros),
		[
			"-",
			[
				"coalesce",
				["get", "separacion_m"],
				12
			],
			3.5
		]
	]
], J = (e, t) => [
	"case",
	q,
	[
		"+",
		[
			"*",
			me,
			W * 2 ** (e - 16)
		],
		t
	],
	[
		"+",
		[
			"*",
			[
				"coalesce",
				["get", "ancho"],
				["get", "ancho_m"],
				K((e) => e.metros)
			],
			W * 2 ** (e - 16)
		],
		t
	]
], Y = (e = 0) => [
	"interpolate",
	["exponential", 2],
	["zoom"],
	12,
	[
		"case",
		q,
		K((t) => t.z12 * .6 + e),
		K((t) => t.z12 + e)
	],
	14,
	[
		"case",
		q,
		K((t) => t.z14 * .6 + e),
		K((t) => t.z14 + e)
	],
	16,
	J(16, e),
	U,
	J(U, e)
], he = K((e) => e.rango), ge = [
	"interpolate",
	["linear"],
	["zoom"],
	12,
	.5,
	16,
	1.4,
	U,
	3
], _e = (e, t) => {
	let n = t * Math.PI / 180, r = (t) => {
		let r = e * W * 2 ** (t - 16);
		return ["literal", [+(r * Math.sin(n)).toFixed(2), +(-r * Math.cos(n)).toFixed(2)]];
	};
	return [
		"interpolate",
		["exponential", 2],
		["zoom"],
		15,
		r(15),
		U,
		r(U)
	];
}, ve = 295, ye = () => [
	"interpolate",
	["exponential", 2],
	["zoom"],
	14,
	[
		"*",
		[
			"coalesce",
			["get", "r"],
			3
		],
		2 ** 14 / 77892
	],
	U,
	[
		"*",
		[
			"coalesce",
			["get", "r"],
			3
		],
		2 ** U / 77892
	]
], be = [
	"match",
	["get", "clase"],
	[
		"motorway",
		"trunk",
		"primary",
		"secondary",
		"tertiary",
		"residential",
		"unclassified",
		"service",
		"living_street",
		"unknown"
	],
	!0,
	!1
], xe = [
	"match",
	["get", "clase"],
	[
		"footway",
		"path",
		"track",
		"steps",
		"pedestrian",
		"cycleway"
	],
	!0,
	!1
], X = (e) => e.techosColor ? n() : Se(e), Se = (e) => [
	"interpolate",
	["linear"],
	[
		"coalesce",
		["get", "area_m2"],
		60
	],
	20,
	e.edificioChico,
	120,
	e.edificio,
	400,
	e.edificioGrande,
	1500,
	e.edificioMax
], Ce = (e) => [
	"match",
	["get", "categoria"],
	[
		"restaurant",
		"bar_and_grill_restaurant",
		"chinese_restaurant",
		"fast_food_restaurant",
		"chicken_restaurant",
		"cafe",
		"bakery",
		"cupcake_shop",
		"dance_club",
		"liquor_store"
	],
	e.poiComida,
	[
		"hotel",
		"hostel",
		"lodging",
		"spa"
	],
	e.poiHospedaje,
	["school", "college_university"],
	e.poiEducacion,
	[
		"hospital",
		"pharmacy",
		"dental_clinic",
		"outpatient_care_facility",
		"health_care"
	],
	e.poiSalud,
	[
		"clothing_store",
		"shopping",
		"electronics_store",
		"department_store",
		"shopping_mall",
		"sportswear_store",
		"womens_clothing_store",
		"beauty_supply_store",
		"arts_crafts_and_hobby_store",
		"beauty_salon"
	],
	e.poiComercio,
	[
		"historic_site",
		"cultural_center",
		"christian_place_of_worship",
		"religious_organization"
	],
	e.poiCultura,
	[
		"park",
		"public_plaza",
		"stadium_arena",
		"gym",
		"sport_or_fitness_facility"
	],
	e.poiOcio,
	[
		"government_office",
		"community_and_government",
		"social_or_community_service",
		"fire_protection_service",
		"notary_public"
	],
	e.poiServicio,
	e.poiOtro
], Z = [
	"min",
	[
		"to-number",
		["get", "altura_m"],
		3
	],
	[
		"match",
		["get", "tipo"],
		"simulada",
		3.2,
		6.5
	]
], we = [-78.53134, -5.63878];
function Te(e, t) {
	let n = M[e].palette, r = [
		"match",
		["get", "clase"],
		["motorway", "trunk"],
		n.troncal,
		"primary",
		n.principal,
		"secondary",
		n.secundaria,
		n.local
	];
	return {
		version: 8,
		name: `BAGUA MASTER · Overture · ${M[e].label}`,
		metadata: {
			"bagis:base": "Overture Maps",
			"bagis:referencia-visual": M[e].label
		},
		light: {
			anchor: "map",
			color: n.luz,
			intensity: .38,
			position: [
				1.6,
				ve,
				38
			]
		},
		sky: {
			"sky-color": n.cielo,
			"horizon-color": n.horizonte,
			"fog-color": n.horizonte,
			"sky-horizon-blend": .7,
			"horizon-fog-blend": .8,
			"fog-ground-blend": .85,
			"atmosphere-blend": 0
		},
		glyphs: se(t),
		sources: {
			[V]: {
				type: "vector",
				url: oe(t),
				attribution: ce(t)
			},
			"bm-alturas": {
				type: "geojson",
				data: {
					type: "FeatureCollection",
					features: []
				},
				...t?.ciudad.alturas ? { attribution: t.ciudad.alturas.atribucion } : {}
			},
			"bm-complemento": {
				type: "geojson",
				data: {
					type: "FeatureCollection",
					features: []
				},
				...t?.ciudad.complemento ? { attribution: t.ciudad.complemento.atribucion } : {}
			},
			"bm-agregados": {
				type: "geojson",
				data: {
					type: "FeatureCollection",
					features: []
				}
			},
			"bm-lugares-movidos": {
				type: "geojson",
				data: {
					type: "FeatureCollection",
					features: []
				}
			}
		},
		layers: [
			{
				id: "bm-fondo",
				type: "background",
				paint: { "background-color": n.fondo }
			},
			{
				id: "bm-terreno",
				type: "fill",
				source: V,
				"source-layer": "terreno",
				filter: [
					"==",
					["geometry-type"],
					"Polygon"
				],
				paint: { "fill-color": n.terreno }
			},
			{
				id: "bm-cobertura",
				type: "fill",
				source: V,
				"source-layer": "cobertura",
				paint: {
					"fill-color": [
						"match",
						["get", "clase"],
						"forest",
						n.cobBosque,
						"crop",
						n.cobCultivo,
						"grass",
						n.cobPasto,
						"shrub",
						n.cobMatorral,
						"barren",
						n.cobDesnudo,
						["wetland", "mangrove"],
						n.cobHumedal,
						n.terreno
					],
					"fill-opacity": [
						"interpolate",
						["linear"],
						["zoom"],
						13,
						[
							"match",
							["get", "clase"],
							"urban",
							0,
							.9
						],
						16,
						[
							"match",
							["get", "clase"],
							"urban",
							0,
							"forest",
							.6,
							.38
						]
					]
				}
			},
			{
				id: "bm-veredas",
				type: "fill",
				source: V,
				"source-layer": "veredas",
				minzoom: 14,
				paint: {
					"fill-color": n.viaBorde,
					"fill-opacity": [
						"interpolate",
						["linear"],
						["zoom"],
						14,
						0,
						15.5,
						1
					]
				}
			},
			{
				id: "bm-manzanas",
				type: "fill",
				source: V,
				"source-layer": "manzanas",
				paint: {
					"fill-color": n.residencial,
					"fill-opacity": [
						"interpolate",
						["linear"],
						["zoom"],
						12,
						.5,
						15,
						1
					]
				}
			},
			{
				id: "bm-bermas",
				type: "fill",
				source: V,
				"source-layer": "bermas",
				filter: [
					">",
					["distance", {
						type: "Point",
						coordinates: we
					}],
					20
				],
				minzoom: 14,
				paint: { "fill-color": n.verde }
			},
			{
				id: "bm-equipamientos",
				type: "fill",
				source: V,
				"source-layer": "equipamientos",
				paint: {
					"fill-color": [
						"match",
						["get", "clase"],
						[
							"school",
							"college",
							"university"
						],
						n.educacion,
						["hospital", "clinic"],
						n.salud,
						"cemetery",
						n.cementerio,
						[
							"stadium",
							"pitch",
							"sports_centre"
						],
						n.deporte,
						"park",
						n.verde,
						n.residencial
					],
					"fill-opacity": .9
				}
			},
			{
				id: "bm-usos",
				type: "fill",
				source: V,
				"source-layer": "usos_suelo",
				paint: {
					"fill-color": [
						"match",
						["get", "clase"],
						["pitch", "stadium"],
						n.deporte,
						[
							"park",
							"resort",
							"grass",
							"garden",
							"recreation_ground"
						],
						n.verde,
						"cemetery",
						n.cementerio,
						[
							"school",
							"college",
							"university",
							"kindergarten"
						],
						n.educacion,
						["hospital", "clinic"],
						n.salud,
						n.residencial
					],
					"fill-opacity": 1
				}
			},
			{
				id: "bm-usos-borde",
				type: "line",
				source: V,
				"source-layer": "usos_suelo",
				minzoom: 14,
				filter: [
					"match",
					["get", "clase"],
					[
						"park",
						"pitch",
						"stadium",
						"resort"
					],
					!0,
					!1
				],
				paint: {
					"line-color": n.verdeBorde,
					"line-width": 1
				}
			},
			{
				id: "bm-manzanas-borde",
				type: "line",
				source: V,
				"source-layer": "manzanas",
				minzoom: 15.5,
				paint: {
					"line-color": n.edificioBorde,
					"line-opacity": .35,
					"line-width": [
						"interpolate",
						["linear"],
						["zoom"],
						15.5,
						.4,
						19,
						1.2
					]
				}
			},
			{
				id: "bm-agua-area",
				type: "fill",
				source: V,
				"source-layer": "agua",
				filter: [
					"==",
					["geometry-type"],
					"Polygon"
				],
				paint: { "fill-color": n.agua }
			},
			{
				id: "bm-agua-linea",
				type: "line",
				source: V,
				"source-layer": "agua",
				filter: [
					"==",
					["geometry-type"],
					"LineString"
				],
				layout: {
					"line-cap": "round",
					"line-join": "round"
				},
				paint: {
					"line-color": n.aguaLinea,
					"line-width": H(1.5, 4, 14)
				}
			},
			{
				id: "bm-senderos",
				type: "line",
				source: V,
				"source-layer": "red_vial",
				minzoom: 14,
				filter: xe,
				layout: {
					"line-cap": "round",
					"line-join": "round"
				},
				paint: {
					"line-color": [
						"interpolate",
						["linear"],
						["zoom"],
						16.5,
						n.sendero,
						17,
						n.senderoClaro
					],
					"line-width": Y(),
					"line-dasharray": [
						"step",
						["zoom"],
						["literal", [2, 1.5]],
						17,
						["literal", [1, 0]]
					]
				}
			},
			{
				id: "bm-vias-borde",
				type: "line",
				source: V,
				"source-layer": "red_vial",
				filter: be,
				layout: {
					"line-cap": "round",
					"line-join": "round",
					"line-sort-key": he
				},
				paint: {
					"line-color": [
						"match",
						["get", "clase"],
						[
							"motorway",
							"trunk",
							"primary",
							"secondary"
						],
						n.viaBordeMayor,
						n.viaBorde
					],
					"line-gap-width": Y(),
					"line-width": ge
				}
			},
			{
				id: "bm-vias",
				type: "line",
				source: V,
				"source-layer": "red_vial",
				filter: be,
				layout: {
					"line-cap": "round",
					"line-join": "round",
					"line-sort-key": he
				},
				paint: {
					"line-color": r,
					"line-width": Y()
				}
			},
			{
				id: "bm-vias-eje",
				type: "line",
				source: V,
				"source-layer": "red_vial",
				minzoom: 16,
				filter: [
					"all",
					[
						"match",
						["get", "clase"],
						[
							"trunk",
							"primary",
							"secondary"
						],
						!0,
						!1
					],
					[
						"!=",
						["get", "doble_calzada"],
						1
					]
				],
				layout: { "line-cap": "butt" },
				paint: {
					"line-color": [
						"match",
						["get", "clase"],
						["trunk", "primary"],
						n.ejeViaPrincipal,
						n.ejeVia
					],
					"line-width": [
						"interpolate",
						["exponential", 2],
						["zoom"],
						16,
						.7,
						20,
						3
					],
					"line-dasharray": [3, 3],
					"line-opacity": [
						"interpolate",
						["linear"],
						["zoom"],
						16,
						0,
						16.6,
						.9
					]
				}
			},
			{
				id: "bm-edificios-sombra",
				type: "fill",
				source: V,
				"source-layer": "edificios",
				minzoom: 15,
				paint: {
					"fill-color": n.edificioSombra,
					"fill-opacity": [
						"interpolate",
						["linear"],
						["zoom"],
						15,
						0,
						16,
						.5
					],
					"fill-translate": _e(1.1, 115),
					"fill-translate-anchor": "map"
				}
			},
			{
				id: "bm-edificios",
				type: "fill",
				source: V,
				"source-layer": "edificios",
				minzoom: 13.5,
				paint: {
					"fill-color": X(n),
					"fill-opacity": [
						"interpolate",
						["linear"],
						["zoom"],
						13.5,
						0,
						14.5,
						n.opacidadEdificio
					]
				}
			},
			{
				id: "bm-edificios-borde",
				type: "line",
				source: V,
				"source-layer": "edificios",
				minzoom: 15,
				paint: {
					"line-color": n.edificioBorde,
					"line-width": [
						"interpolate",
						["linear"],
						["zoom"],
						15,
						.4,
						18,
						1.1
					]
				}
			},
			{
				id: "bm-complemento",
				type: "fill",
				source: "bm-complemento",
				minzoom: 13.5,
				paint: {
					"fill-color": X(n),
					"fill-opacity": [
						"interpolate",
						["linear"],
						["zoom"],
						13.5,
						0,
						14.5,
						n.opacidadEdificio
					]
				}
			},
			{
				id: "bm-complemento-borde",
				type: "line",
				source: "bm-complemento",
				minzoom: 15,
				paint: {
					"line-color": n.edificioBorde,
					"line-width": [
						"interpolate",
						["linear"],
						["zoom"],
						15,
						.4,
						18,
						1.1
					]
				}
			},
			{
				id: "bm-agregados",
				type: "fill",
				source: "bm-agregados",
				minzoom: 13.5,
				paint: {
					"fill-color": X(n),
					"fill-opacity": [
						"interpolate",
						["linear"],
						["zoom"],
						13.5,
						0,
						14.5,
						n.opacidadEdificio
					]
				}
			},
			{
				id: "bm-agregados-borde",
				type: "line",
				source: "bm-agregados",
				minzoom: 15,
				paint: {
					"line-color": n.edificioBorde,
					"line-width": [
						"interpolate",
						["linear"],
						["zoom"],
						15,
						.4,
						18,
						1.1
					]
				}
			},
			{
				id: "bm-arboles-sombra",
				type: "circle",
				source: V,
				"source-layer": "arboles",
				minzoom: 14.5,
				paint: {
					"circle-radius": ye(),
					"circle-color": n.arbolSombra,
					"circle-opacity": [
						"interpolate",
						["linear"],
						["zoom"],
						14.5,
						0,
						15.5,
						.35
					],
					"circle-translate": _e(1.6, 115),
					"circle-translate-anchor": "map",
					"circle-pitch-alignment": "map"
				}
			},
			{
				id: "bm-arboles",
				type: "circle",
				source: V,
				"source-layer": "arboles",
				minzoom: 14.5,
				paint: {
					"circle-radius": ye(),
					"circle-color": [
						"interpolate",
						["linear"],
						[
							"coalesce",
							["get", "h"],
							8
						],
						4,
						n.arbol,
						20,
						n.arbolBorde
					],
					"circle-opacity": [
						"interpolate",
						["linear"],
						["zoom"],
						14.5,
						0,
						15.2,
						.92
					],
					"circle-stroke-color": n.arbolBorde,
					"circle-stroke-width": [
						"interpolate",
						["linear"],
						["zoom"],
						15,
						.3,
						19,
						1.2
					],
					"circle-pitch-alignment": "map"
				}
			},
			{
				id: "bm-conectores",
				type: "circle",
				source: V,
				"source-layer": "conectores",
				minzoom: 17.5,
				paint: {
					"circle-radius": [
						"interpolate",
						["linear"],
						["zoom"],
						17.5,
						2.2,
						U,
						4.5
					],
					"circle-color": n.halo,
					"circle-stroke-color": n.viaBorde,
					"circle-stroke-width": 1.2
				}
			},
			{
				id: "bm-edificios-3d",
				type: "fill-extrusion",
				source: V,
				"source-layer": "edificios",
				minzoom: 15,
				filter: ["has", "altura_m"],
				layout: { visibility: "none" },
				paint: {
					"fill-extrusion-color": n.edificioGrande,
					"fill-extrusion-height": Z,
					"fill-extrusion-opacity": Math.min(.85, n.opacidadVolumen)
				}
			},
			{
				id: "bm-alturas-sombra",
				type: "fill",
				source: "bm-alturas",
				minzoom: 15,
				layout: { visibility: "none" },
				paint: {
					"fill-color": n.sombra,
					"fill-opacity": .32,
					"fill-translate": _e(7, 115),
					"fill-translate-anchor": "map"
				}
			},
			{
				id: "bm-alturas-3d",
				type: "fill-extrusion",
				source: "bm-alturas",
				minzoom: 15,
				layout: { visibility: "none" },
				paint: {
					"fill-extrusion-height": Z,
					"fill-extrusion-base": 0,
					"fill-extrusion-color": [
						"case",
						[
							"==",
							["get", "tipo"],
							"simulada"
						],
						n.simulada,
						[
							"interpolate",
							["linear"],
							["get", "altura_m"],
							2,
							n.volumenBajo,
							8,
							n.volumenMedio,
							20,
							n.volumenAlto,
							40,
							n.volumenMaximo
						]
					],
					"fill-extrusion-vertical-gradient": !0,
					"fill-extrusion-opacity": n.opacidadVolumen
				}
			},
			{
				id: "bm-alturas-seleccion",
				type: "fill-extrusion",
				source: "bm-alturas",
				minzoom: 15,
				filter: [
					"==",
					["get", "id"],
					""
				],
				layout: { visibility: "none" },
				paint: {
					"fill-extrusion-height": Z,
					"fill-extrusion-color": n.seleccion,
					"fill-extrusion-opacity": .95
				}
			},
			{
				id: "bm-complemento-3d",
				type: "fill-extrusion",
				source: "bm-complemento",
				minzoom: 15,
				layout: { visibility: "none" },
				paint: {
					"fill-extrusion-height": Z,
					"fill-extrusion-base": 0,
					"fill-extrusion-color": [
						"case",
						[
							"==",
							["get", "origen_altura"],
							"estimada_default"
						],
						n.simulada,
						[
							"interpolate",
							["linear"],
							["get", "altura_m"],
							2,
							n.volumenBajo,
							8,
							n.volumenMedio,
							20,
							n.volumenAlto,
							40,
							n.volumenMaximo
						]
					],
					"fill-extrusion-vertical-gradient": !0,
					"fill-extrusion-opacity": n.opacidadVolumen
				}
			},
			{
				id: "bm-agregados-3d",
				type: "fill-extrusion",
				source: "bm-agregados",
				minzoom: 15,
				layout: { visibility: "none" },
				paint: {
					"fill-extrusion-height": Z,
					"fill-extrusion-base": 0,
					"fill-extrusion-color": n.simulada,
					"fill-extrusion-vertical-gradient": !0,
					"fill-extrusion-opacity": n.opacidadVolumen
				}
			},
			{
				id: "bm-complemento-seleccion",
				type: "line",
				source: "bm-complemento",
				filter: [
					"==",
					["get", "id"],
					""
				],
				paint: {
					"line-color": n.seleccion,
					"line-width": 3
				}
			},
			{
				id: "bm-seleccion-area",
				type: "line",
				source: V,
				"source-layer": "edificios",
				filter: [
					"==",
					["get", "id"],
					""
				],
				paint: {
					"line-color": n.seleccion,
					"line-width": 3
				}
			},
			{
				id: "bm-seleccion-via",
				type: "line",
				source: V,
				"source-layer": "red_vial",
				filter: [
					"==",
					["get", "id"],
					""
				],
				layout: { "line-cap": "round" },
				paint: {
					"line-color": n.seleccion,
					"line-width": Y(4),
					"line-opacity": .55
				}
			},
			{
				id: "bm-agua-texto",
				type: "symbol",
				source: V,
				"source-layer": "agua",
				filter: [
					"all",
					["has", "nombre"],
					[
						"==",
						["geometry-type"],
						"LineString"
					]
				],
				layout: {
					"symbol-placement": "line",
					"text-field": ["get", "nombre"],
					"text-font": ["Noto Sans Italic"],
					"text-size": [
						"interpolate",
						["linear"],
						["zoom"],
						12,
						12,
						17,
						16
					],
					"text-letter-spacing": .08
				},
				paint: {
					"text-color": n.aguaTexto,
					"text-halo-color": n.halo,
					"text-halo-width": 1.8
				}
			},
			{
				id: "bm-agua-texto-area",
				type: "symbol",
				source: V,
				"source-layer": "agua",
				minzoom: 15,
				filter: [
					"all",
					["has", "nombre"],
					[
						"==",
						["geometry-type"],
						"Polygon"
					]
				],
				layout: {
					"text-field": ["get", "nombre"],
					"text-font": ["Noto Sans Italic"],
					"text-size": 12
				},
				paint: {
					"text-color": n.aguaTexto,
					"text-halo-color": n.halo,
					"text-halo-width": 1.8
				}
			},
			{
				id: "bm-calles-texto",
				type: "symbol",
				source: V,
				"source-layer": "calles_rotulo",
				minzoom: 14.5,
				filter: [
					"==",
					["get", "tipo"],
					"calle"
				],
				layout: {
					"symbol-placement": "line",
					"symbol-sort-key": [
						"*",
						-1,
						["get", "rango"]
					],
					"text-field": ["get", "nombre"],
					"text-font": [
						"case",
						[
							">=",
							[
								"coalesce",
								["get", "rango"],
								0
							],
							3
						],
						["literal", ["Noto Sans Medium"]],
						["literal", ["Noto Sans Regular"]]
					],
					"text-size": [
						"interpolate",
						["linear"],
						["zoom"],
						14.5,
						10.5,
						16,
						12,
						18,
						14
					],
					"text-letter-spacing": .02,
					"text-padding": 2,
					"symbol-spacing": 360,
					"text-max-angle": 45
				},
				paint: {
					"text-color": n.texto,
					"text-halo-color": n.halo,
					"text-halo-width": 1.4,
					"text-halo-blur": .4
				}
			},
			{
				id: "bm-rutas-texto",
				type: "symbol",
				source: V,
				"source-layer": "calles_rotulo",
				minzoom: 12.5,
				filter: [
					"==",
					["get", "tipo"],
					"ruta"
				],
				layout: {
					"symbol-placement": "line",
					"text-field": ["get", "nombre"],
					"text-font": ["Noto Sans Italic"],
					"text-size": [
						"interpolate",
						["linear"],
						["zoom"],
						12.5,
						11,
						16,
						13,
						18,
						15
					],
					"text-letter-spacing": .05,
					"text-padding": 2,
					"symbol-spacing": 420,
					"text-max-angle": 45
				},
				paint: {
					"text-color": n.rutaTexto,
					"text-halo-color": n.halo,
					"text-halo-width": 2.2
				}
			},
			{
				id: "bm-terreno-texto",
				type: "symbol",
				source: V,
				"source-layer": "terreno",
				filter: [
					"all",
					["has", "nombre"],
					[
						"==",
						["geometry-type"],
						"LineString"
					]
				],
				layout: {
					"symbol-placement": "line",
					"text-field": ["get", "nombre"],
					"text-font": ["Noto Sans Italic"],
					"text-size": 12
				},
				paint: {
					"text-color": n.textoSecundario,
					"text-halo-color": n.halo,
					"text-halo-width": 1.5
				}
			},
			{
				id: "bm-lugares",
				type: "circle",
				source: V,
				"source-layer": "lugares",
				minzoom: 15.5,
				paint: {
					"circle-radius": [
						"interpolate",
						["linear"],
						["zoom"],
						15.5,
						3,
						18,
						6
					],
					"circle-color": Ce(n),
					"circle-stroke-color": n.halo,
					"circle-stroke-width": 1.8
				}
			},
			{
				id: "bm-lugares-texto",
				type: "symbol",
				source: V,
				"source-layer": "lugares",
				minzoom: 16,
				layout: {
					"text-field": ["get", "nombre"],
					"text-font": ["Noto Sans Medium"],
					"text-size": [
						"interpolate",
						["linear"],
						["zoom"],
						16,
						10.5,
						18,
						12.5
					],
					"text-offset": [0, 1.1],
					"text-anchor": "top",
					"text-max-width": 10,
					"text-optional": !0
				},
				paint: {
					"text-color": n.texto,
					"text-halo-color": n.halo,
					"text-halo-width": 1.8
				}
			},
			{
				id: "bm-lugares-movidos",
				type: "circle",
				source: "bm-lugares-movidos",
				minzoom: 15.5,
				paint: {
					"circle-radius": [
						"interpolate",
						["linear"],
						["zoom"],
						15.5,
						3,
						18,
						6
					],
					"circle-color": Ce(n),
					"circle-stroke-color": n.halo,
					"circle-stroke-width": 1.8
				}
			},
			{
				id: "bm-lugares-movidos-texto",
				type: "symbol",
				source: "bm-lugares-movidos",
				minzoom: 16,
				layout: {
					"text-field": ["get", "nombre"],
					"text-font": ["Noto Sans Medium"],
					"text-size": [
						"interpolate",
						["linear"],
						["zoom"],
						16,
						10.5,
						18,
						12.5
					],
					"text-offset": [0, 1.1],
					"text-anchor": "top",
					"text-max-width": 10,
					"text-optional": !0
				},
				paint: {
					"text-color": n.texto,
					"text-halo-color": n.halo,
					"text-halo-width": 1.8
				}
			}
		]
	};
}
var Ee = [
	{
		layer: "bm-complemento-3d",
		tabla: "edificio_complemento"
	},
	{
		layer: "bm-alturas-3d",
		tabla: "edificio"
	},
	{
		layer: "bm-lugares-movidos",
		tabla: "lugar"
	},
	{
		layer: "bm-lugares",
		tabla: "lugar"
	},
	{
		layer: "bm-conectores",
		tabla: "conector"
	},
	{
		layer: "bm-vias",
		tabla: "red_vial"
	},
	{
		layer: "bm-senderos",
		tabla: "red_vial"
	},
	{
		layer: "bm-edificios",
		tabla: "edificio"
	},
	{
		layer: "bm-complemento",
		tabla: "edificio_complemento"
	},
	{
		layer: "bm-agua-linea",
		tabla: "agua"
	},
	{
		layer: "bm-agua-area",
		tabla: "agua"
	},
	{
		layer: "bm-equipamientos",
		tabla: "equipamiento"
	},
	{
		layer: "bm-usos",
		tabla: "uso_suelo"
	},
	{
		layer: "bm-manzanas",
		tabla: "manzana"
	},
	{
		layer: "bm-terreno",
		tabla: "terreno"
	}
], De = "bm-extra";
function Oe(e = "positron", t) {
	let n = Te(e, t), r = t?.ciudad.teselasExtra, i = {
		"bm-alturas": "alturas",
		"bm-complemento": "complemento"
	}, a = t?.ciudad.teselas;
	if (a && (n.sources[V] = {
		type: "vector",
		tiles: [`${P(`${t.ciudad.id}/${a.carpeta}`, t.datos)}/{z}/{x}/{y}.bin?v=${t.ciudad.revisionTeselas ?? ""}`],
		minzoom: a.minzoom,
		maxzoom: a.maxzoom,
		attribution: ce(t)
	}), r) {
		let e = Object.keys(i).map((e) => n.sources[e].attribution).filter(Boolean).join(" · ");
		for (let e of Object.keys(i)) delete n.sources[e];
		n.sources[De] = {
			type: "vector",
			tiles: [`${P(`${t.ciudad.id}/${r}`, t.datos)}/{z}/{x}/{y}.bin?v=${t.ciudad.revisionTeselas ?? ""}`],
			minzoom: 15,
			maxzoom: 16,
			...e ? { attribution: e } : {}
		};
	}
	return {
		...n,
		layers: n.layers.map((e) => {
			let t = e;
			return r && "source" in t && typeof t.source == "string" && i[t.source] && (t = {
				...t,
				source: De,
				"source-layer": i[t.source]
			}), t.type === "line" ? {
				...t,
				layout: {
					...t.layout,
					"line-join": "round",
					"line-cap": "round"
				}
			} : t;
		})
	};
}
// src/equipo.ts
var ke = () => typeof navigator > "u" ? void 0 : navigator.deviceMemory;
function Q() {
	if (typeof navigator > "u") return "alto";
	let e = ke();
	if (e !== void 0 && e <= 2) return "bajo";
	let t = typeof matchMedia < "u" && matchMedia("(pointer: coarse)").matches;
	return e !== void 0 && e <= 4 || t ? "medio" : "alto";
}
function Ae() {
	return Q() === "bajo";
}
function je(e = Q()) {
	let t = typeof window > "u" ? 1 : window.devicePixelRatio || 1;
	return e === "bajo" ? Math.min(t, 1) : e === "medio" ? Math.min(t, 1.25) : Math.min(Math.max(t, 1.5), 2);
}
function Me(e = Q()) {
	if (e === "alto") return /* @__PURE__ */ new Set();
	let t = [
		"bm-alturas-sombra",
		"bm-edificios-sombra",
		"bm-arboles-sombra",
		"bm-vias-eje",
		"bm-usos-borde",
		"bm-manzanas-borde",
		"bm-agua-texto-area",
		"bm-terreno-texto"
	];
	return e === "medio" ? new Set(t) : /* @__PURE__ */ new Set([
		...t,
		"bm-edificios-borde",
		"bm-complemento-borde",
		"bm-agregados-borde"
	]);
}
// src/mapa/mapa.tsx
var Ne = "bm-ciudad-3d", Pe = [
	"bm-complemento",
	"bm-complemento-borde",
	"bm-complemento-3d"
], Fe = null, $ = (e) => ["!", [
	"in",
	["get", "id"],
	["literal", e]
]], Ie = ["bm-lugares-movidos", "bm-lugares"], Le = [
	"bm-edificios-3d",
	"bm-alturas-3d",
	"bm-alturas-sombra",
	"bm-alturas-seleccion"
], Re = {
	"2d": [0, 0],
	"2.5d": [58, 58],
	"3d": [0, 75]
};
function ze(e, t) {
	let n = Ee.filter((t) => e.getLayer(t.layer)), r = e.queryRenderedFeatures(t, { layers: n.map((e) => e.layer) });
	for (let e of n) {
		let t = r.find((t) => t.layer.id === e.layer), n = t?.properties?.id;
		if (typeof n == "string") return {
			tabla: e.tabla,
			id: n,
			propiedades: { ...t.properties }
		};
	}
	return null;
}
function Be(e, t, n) {
	let r = 0, i = 0, a = 0, o = 0;
	e.on("render", () => {
		let s = performance.now(), c = s - r;
		if (r = s, !(!e.isMoving() || c > 400) && (i++, c > 40 && a++, !(i < 30))) {
			if (a / i > .5) {
				o++, o === 1 && n("medio"), o === 2 && n("bajo");
				let r = e.getPixelRatio();
				r > .85 && e.setPixelRatio(Math.max(.85, r - .25)), t.dataset.resolucion = e.getPixelRatio().toFixed(2), t.dataset.aligerado = String(o);
			}
			i = 0, a = 0;
		}
	});
}
function Ve(e, t) {
	let n = !!e.getSource(De);
	if (!n && !e.getSource("bm-alturas")) return;
	let r = [
		"==",
		["get", "id"],
		t
	];
	return e.querySourceFeatures(n ? "bm-extra" : "bm-alturas", {
		filter: r,
		...n ? { sourceLayer: "alturas" } : {}
	})[0]?.properties ?? void 0;
}
function He({ origen: e, seleccion: t, vista: n, tema: r, modo3d: c, alturas: l, mostrarSimuladas: u, complemento: d, correcciones: f, onSeleccion: p, onMapa: m, onFallo: h, onCiudad: g }) {
	let _ = o(null), v = o(null), y = o(null), b = o(!1), S = o(/* @__PURE__ */ new Set()), C = o({
		onSeleccion: p,
		onMapa: m,
		onFallo: h,
		onCiudad: g
	}), ee = o(!1), w = o(e), T = o(r), E = n !== "2d", D = !!e.ciudad.ciudad3d && c === "ciudad", O = E && D, [k, te] = s(!1), [A, ne] = s(!1), j = a(() => new Map((l?.features ?? []).map((e) => [String(e.properties?.id), e.properties])), [l]), N = o(j);
	return i(() => {
		C.current = {
			onSeleccion: p,
			onMapa: m,
			onFallo: h,
			onCiudad: g
		}, ee.current = O, N.current = j;
	}, [
		p,
		m,
		h,
		g,
		O,
		j
	]), i(() => {
		let e = _.current;
		if (!e) return;
		let t = !1, n, r = new ResizeObserver(() => n?.resize());
		return r.observe(e), B(F(w.current.datos)).then((r) => {
			if (t) return;
			let { ciudad: i } = w.current, [[a, o], [s, c]] = i.limites, l = Fe?.ciudad === i.id ? Fe : null, u = Q(), d = u === "bajo";
			n = new r.Map({
				container: e,
				style: Oe(T.current, w.current),
				center: l?.center ?? i.centro,
				zoom: l?.zoom ?? i.zoom.inicial,
				pitch: l?.pitch ?? 0,
				minZoom: i.zoom.minimo,
				maxZoom: i.zoom.maximo,
				maxPitch: 75,
				maxBounds: [[a - .01, o - .01], [s + .01, c + .01]],
				attributionControl: { compact: !0 },
				dragRotate: !1,
				pitchWithRotate: !0,
				pixelRatio: je(u),
				fadeDuration: d ? 0 : 200,
				maxTileCacheSize: d ? 40 : null,
				canvasContextAttributes: { antialias: !d }
			}), v.current = n, e.dataset.nivel = u, S.current = Me(u), Be(n, e, (e) => {
				b.current = !0, y.current?.setLow(!0);
				for (let t of Me(e)) S.current.add(t), n?.getLayer(t) && n.setLayoutProperty(t, "visibility", "none");
			}), u !== "alto" && (b.current = !0, n.setSourceTileLodParams(3, 2)), n.touchZoomRotate.disableRotation(), n.getCanvas().setAttribute("aria-label", `Mapa urbano de ${w.current.ciudad.nombre}`), n.on("load", () => {
				if (!t) {
					for (let e of S.current) n.getLayer(e) && n.setLayoutProperty(e, "visibility", "none");
					e.dataset.ready = "true", te(!0), C.current.onMapa(n ?? null);
				}
			}), n.once("idle", () => {
				!t && n?.getSource("bm-complemento")?.type === "geojson" && i.complemento && n.getSource("bm-complemento").setData(P(`${i.id}/complemento.geojson`, w.current.datos));
			}), n.on("moveend", () => {
				if (!n) return;
				let e = n.getCenter();
				Fe = {
					ciudad: w.current.ciudad.id,
					center: [e.lng, e.lat],
					zoom: n.getZoom(),
					pitch: n.getPitch()
				};
			}), n.on("idle", () => {
				n && (e.dataset.zoom = n.getZoom().toFixed(2), e.dataset.pitch = n.getPitch().toFixed(0));
			}), n.on("error", (e) => {
				!t && !n?.loaded() && C.current.onFallo(), console.warn("bagis:", e.error?.message);
			}), n.on("click", (e) => {
				n && (ee.current && y.current && !n.queryRenderedFeatures(e.point, { layers: Ie.filter((e) => n.getLayer(e)) })[0] ? y.current.pick(e.point.x, e.point.y).then((t) => {
					C.current.onSeleccion(t ? {
						tabla: "edificio",
						id: t,
						propiedades: {
							...N.current.get(t) ?? Ve(n, t),
							id: t
						}
					} : ze(n, e.point));
				}) : C.current.onSeleccion(ze(n, e.point)));
			}), n.on("mousemove", (e) => {
				if (!n) return;
				let t = Ee.map((e) => e.layer).filter((e) => n.getLayer(e) && e !== "bm-terreno" && e !== "bm-usos");
				n.getCanvas().style.cursor = n.queryRenderedFeatures(e.point, { layers: t }).length ? "pointer" : "";
			});
		}).catch(() => {
			t || C.current.onFallo();
		}), () => {
			t = !0, r.disconnect(), C.current.onMapa(null), n?.remove(), v.current = null, y.current = null;
		};
	}, []), i(() => {
		let t = v.current;
		if (!t || !k || !D) return;
		let n = !0;
		return C.current.onCiudad?.({ estado: "cargando" }), import("./city-layer-DsFfI6Dd.js").then(({ CityLayer: r }) => {
			if (n && v.current === t) {
				if (!y.current) {
					let n = new r(e.ciudad.centro);
					n.onStats = (e) => C.current.onCiudad?.({
						estado: "lista",
						stats: e
					}), n.onError = () => C.current.onCiudad?.({ estado: "error" }), t.addLayer(n, "bm-complemento-seleccion"), t.setLayoutProperty(Ne, "visibility", "none"), b.current && n.setLow(!0), y.current = n, ne(!0);
				}
				y.current.load(`${P(`${e.ciudad.id}/${e.ciudad.ciudad3dArchivo ?? "ciudad3d.json"}`, e.datos)}?v=${e.ciudad.revisionTeselas ?? ""}`);
			}
		}).catch(() => C.current.onCiudad?.({ estado: "error" })), () => {
			n = !1;
		};
	}, [
		k,
		D,
		e
	]), i(() => {
		let e = v.current;
		if (!e || !k) return;
		let n = (e) => t?.tabla === e ? t.id : "";
		e.setFilter("bm-seleccion-area", [
			"==",
			["get", "id"],
			n("edificio")
		]), e.setFilter("bm-seleccion-via", [
			"==",
			["get", "id"],
			n("red_vial")
		]), e.setFilter("bm-complemento-seleccion", [
			"==",
			["get", "id"],
			n("edificio_complemento")
		]), y.current?.setSelected(n("edificio"));
	}, [
		t,
		k,
		A
	]), i(() => {
		let t = v.current;
		if (!t || !k) return;
		let n = Oe(r, e);
		for (let e of n.layers) if (t.getLayer(e.id) && "paint" in e) for (let [n, r] of Object.entries(e.paint ?? {})) t.setPaintProperty(e.id, n, r);
		let i = M[r].palette;
		y.current?.setTheme({
			night: i.noche,
			saturation: i.saturacion,
			selection: i.seleccion,
			fog: i.horizonte
		}), t.setLight(n.light), t.setSky(n.sky), _.current && (_.current.dataset.theme = r);
	}, [
		r,
		e,
		k,
		A
	]), i(() => {
		let e = v.current?.getSource("bm-alturas");
		k && l && e?.type === "geojson" && e.setData(l);
	}, [l, k]), i(() => {
		let e = v.current?.getSource("bm-complemento");
		k && d && e?.type === "geojson" && e.setData(d);
	}, [d, k]), i(() => {
		let e = v.current;
		if (!e || !k) return;
		let t = f?.ocultos.edificio_complemento ?? [];
		for (let n of Pe) e.getLayer(n) && e.setFilter(n, t.length ? $(t) : null);
	}, [f, k]), i(() => {
		let e = v.current;
		if (!e || !k) return;
		let t = f?.ocultos.edificio ?? [];
		for (let n of [
			"bm-edificios",
			"bm-edificios-borde",
			"bm-edificios-sombra"
		]) e.setFilter(n, $(t));
		e.setFilter("bm-edificios-3d", [
			"all",
			["has", "altura_m"],
			$(t)
		]);
		let n = (f?.lugaresMovidos.features ?? []).map((e) => String(e.properties?.id)), r = $([...f?.ocultos.lugar ?? [], ...n]);
		e.setFilter("bm-lugares", r), e.setFilter("bm-lugares-texto", r);
		let i = {
			type: "FeatureCollection",
			features: []
		};
		e.getSource("bm-lugares-movidos").setData(f?.lugaresMovidos ?? i), e.getSource("bm-agregados").setData(f?.edificiosAgregados ?? i), y.current?.setHidden(t);
	}, [
		f,
		k,
		A
	]), i(() => {
		let e = v.current;
		if (!e || !k) return;
		let n = $(f?.ocultos.edificio ?? []), r = u ? ["all", n] : [
			"all",
			n,
			[
				"!=",
				["get", "tipo"],
				"simulada"
			]
		];
		y.current?.setHideSimulated(!u), e.setFilter("bm-alturas-3d", r), e.setFilter("bm-alturas-sombra", r), e.setFilter("bm-alturas-seleccion", [
			"all",
			r,
			[
				"==",
				["get", "id"],
				t?.tabla === "edificio" ? t.id : ""
			]
		]);
	}, [
		u,
		t,
		f,
		k,
		A
	]), i(() => {
		let e = v.current;
		if (!e || !k) return;
		let t = (t, n) => e.setLayoutProperty(t, "visibility", S.current.has(t) ? "none" : n);
		for (let e of Le) t(e, E && !O ? "visible" : "none");
		t("bm-complemento-3d", E && !O ? "visible" : "none"), t("bm-agregados-3d", E ? "visible" : "none"), e.getLayer(Ne) && t(Ne, O ? "visible" : "none");
		for (let n of ["bm-arboles", "bm-arboles-sombra"]) e.getLayer(n) && t(n, E && !O ? "visible" : "none");
		e.getLayer("bm-edificios-sombra") && t("bm-edificios-sombra", O ? "none" : "visible"), O && y.current?.rise(), e.getLayer("bm-lugares") && e.setLayerZoomRange("bm-lugares", O ? 18.4 : 15.5, 24), e.getLayer("bm-lugares-texto") && e.setLayerZoomRange("bm-lugares-texto", O ? 18.4 : 16, 24), E ? (e.dragRotate.enable(), e.touchZoomRotate.enableRotation(), e.touchPitch.enable()) : (e.dragRotate.disable(), e.touchZoomRotate.disableRotation(), e.touchPitch.disable());
		let [r, i] = Re[n], a = n === "3d" ? Math.max(e.getPitch(), 68) : r;
		e.setMinPitch(0), e.setMaxPitch(75), e.easeTo({
			pitch: a,
			bearing: E ? e.getBearing() || -20 : 0,
			zoom: E ? Math.max(16.2, e.getZoom()) : e.getZoom(),
			duration: 900
		}), e.once("moveend", () => {
			e.setMinPitch(r), e.setMaxPitch(i);
		});
	}, [
		n,
		E,
		O,
		k,
		A
	]), /* @__PURE__ */ x("div", {
		ref: _,
		className: "bagis-map",
		"data-testid": "mapa",
		"data-ready": "false",
		"data-theme": r,
		"data-modo": n,
		"data-modo3d": D ? "ciudad" : "clasico"
	});
}
// src/bagis.tsx
function Ue({ datos: e = ie, ciudad: t = ae, temaInicial: n = ne, tema: c, onTema: l, vistaInicial: u = "2d", vista: d, onVista: f, modo3dInicial: p = "clasico", modo3d: m, onModo3d: h, leyenda: g = !0, controles: _ = !0, selectorTema: v = !0, ficha: y = !0, alturasModeladas: C = !0, onSeleccion: w, onMapa: T, children: E, className: D }) {
	let [O, te] = s(null), [A, j] = s(null), [M, P] = s(n), [oe, se] = s(u), [F, ce] = s(C), [I, le] = s(!1), [L, R] = s(p), [z, pe] = s(null), B = c ?? M, V = d ?? oe, H = m ?? L, U = V !== "2d", W = ue(e, t), G = de(e, t, U && !!W.datos && !W.datos?.teselasExtra), K = fe(e, t), q = a(() => W.datos ? {
		datos: e,
		ciudad: W.datos
	} : null, [e, W.datos]), me = o({
		onSeleccion: w,
		onMapa: T
	});
	i(() => {
		me.current = {
			onSeleccion: w,
			onMapa: T
		};
	}, [w, T]);
	let J = o(null), Y = r((e) => {
		let t = e?.tabla === "edificio" && e.propiedades.altura_m === void 0 && J.current ? Ve(J.current, e.id) : void 0, n = t && e ? {
			...e,
			propiedades: {
				...e.propiedades,
				...t
			}
		} : e;
		j(n), me.current.onSeleccion?.(n);
	}, []), he = r((e) => {
		J.current = e, te(e), me.current.onMapa?.(e);
	}, []), ge = r(() => le(!0), []), _e = (e) => {
		P(e), l?.(e);
	}, ve = (e) => {
		se(e), f?.(e);
	}, ye = (e) => {
		R(e), h?.(e);
	}, be = !!W.datos?.ciudad3d && H === "ciudad", xe = a(() => {
		let e = W.datos?.alturas?.conteo;
		if (e) return e;
		let t = {
			estimada: 0,
			simulada: 0
		};
		for (let e of G.datos?.features ?? []) {
			let n = e.properties?.tipo;
			n in t && (t[n] += 1);
		}
		return t;
	}, [G.datos, W.datos]), X = a(() => {
		if (A?.tabla !== "edificio" || A.propiedades.altura_m !== void 0) return A;
		let e = G.datos?.features.find((e) => e.properties?.id === A.id)?.properties ?? (O ? Ve(O, A.id) : void 0);
		return e ? {
			...A,
			propiedades: {
				...A.propiedades,
				...e
			}
		} : A;
	}, [
		A,
		G.datos,
		O
	]);
	return /* @__PURE__ */ S("div", {
		className: `bagis${D ? ` ${D}` : ""}`,
		"aria-label": `Mapa urbano de ${W.datos?.nombre ?? ""}`,
		children: [
			q && /* @__PURE__ */ x(He, {
				origen: q,
				seleccion: A,
				vista: V,
				tema: B,
				modo3d: H,
				alturas: G.datos,
				mostrarSimuladas: F,
				correcciones: K.datos,
				onSeleccion: Y,
				onMapa: he,
				onFallo: ge,
				onCiudad: pe
			}, `${e}|${q.ciudad.id}`),
			_ && W.datos && /* @__PURE__ */ x(ee, {
				ciudad: W.datos,
				mapa: O,
				vista: V,
				onVista: ve,
				modo3d: H,
				onModo3d: ye
			}),
			v && /* @__PURE__ */ x(re, {
				tema: B,
				onCambio: _e
			}),
			g && /* @__PURE__ */ x(N, {
				tema: B,
				vista: V,
				ciudad3d: be
			}),
			U && /* @__PURE__ */ S("details", {
				className: "bagis-height-notice",
				children: [
					/* @__PURE__ */ S("summary", { children: [V === "3d" ? "Vista 3D libre" : "Vista 2.5D", " · alturas"] }),
					V === "3d" && /* @__PURE__ */ x("span", {
						className: "bagis-height-observed",
						children: "Gira e inclina con clic derecho o Ctrl + arrastrar; en pantalla táctil, con dos dedos."
					}),
					be && /* @__PURE__ */ x("span", {
						className: "bagis-height-observed",
						"data-testid": "bagis-estado-ciudad",
						children: z?.estado === "error" ? "No se pudo armar la ciudad 3D. Los volúmenes simples siguen disponibles." : z?.estado === "lista" && z.stats ? `Ciudad 3D: ${z.stats.edificios.toLocaleString("es-PE")} edificios, ${z.stats.arboles.toLocaleString("es-PE")} árboles por satélite y ${z.stats.vehiculos} vehículos de ejemplo` : "Armando la ciudad 3D…"
					}),
					G.error ? /* @__PURE__ */ S(b, { children: [
						"No se pudieron cargar las alturas.",
						" ",
						/* @__PURE__ */ x("button", {
							type: "button",
							onClick: G.reintentar,
							children: "Reintentar"
						})
					] }) : G.cargando ? "Cargando alturas…" : /* @__PURE__ */ S(b, { children: [/* @__PURE__ */ S("span", {
						className: "bagis-height-observed",
						children: [
							W.datos?.alturas?.fuente ?? "Observadas",
							":",
							" ",
							xe.estimada.toLocaleString("es-PE")
						]
					}), /* @__PURE__ */ S("label", {
						className: "bagis-height-simulated",
						children: [
							/* @__PURE__ */ x("input", {
								type: "checkbox",
								checked: F,
								onChange: (e) => ce(e.target.checked)
							}),
							"Modeladas: ",
							xe.simulada.toLocaleString("es-PE")
						]
					})] })
				]
			}),
			(I || W.error) && /* @__PURE__ */ S("div", {
				className: "bagis-failure",
				role: "alert",
				children: [
					"No se pudo cargar la cartografía de «",
					t,
					"». Revisa que los datos estén publicados en",
					" ",
					e,
					"."
				]
			}),
			y && X && /* @__PURE__ */ x(k, {
				seleccion: X,
				onCerrar: () => Y(null)
			}, `${X.tabla}-${X.id}`),
			E
		]
	});
}
export { Ue as Bagis, ae as CIUDAD_POR_DEFECTO, ie as DATOS_POR_DEFECTO, ne as DEFAULT_THEME, N as Leyenda, M as MAP_THEMES, He as Mapa, Ee as SELECTABLE_LAYERS, V as SOURCE, A as THEME_NAMES, F as WORKER_URL, Oe as buildStyle, Me as capasRecortadas, P as dataUrl, Ae as equipoLiviano, B as loadMapRuntime, Q as nivelEquipo, je as resolucionMapa, ue as useCiudad };
