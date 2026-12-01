// src/mapa/ciudad/palette.ts
var e = [
	"#8b9396",
	"#9a5a3d",
	"#b65a3a",
	"#9f9685",
	"#4f7f9c",
	"#a9583f",
	"#a2402f",
	"#a6a296",
	"#a88d5e"
], t = [
	"Calamina",
	"Calamina oxidada",
	"Teja",
	"Concreto armado",
	"Calamina pintada",
	"Concreto impermeabilizado",
	"Calamina roja",
	"Fibrocemento",
	"Caña o estera"
], n = [
	[0, 80],
	[1, 40],
	[4, 25],
	[6, 20],
	[7, 25],
	[3, 24],
	[5, 8],
	[2, 16],
	[8, 18]
], r = (() => {
	let e = [], t = n.map(([e, t]) => ({
		roof: e,
		n: t
	}));
	for (; e.length < 256;) for (let n of t) n.n > 0 && (e.push(n.roof), n.n--);
	return e.slice(0, 256);
})(), i = [
	"#c06a42",
	"#ecdcb8",
	"#e8bd57",
	"#cf7653",
	"#ec9a7c",
	"#86c0dc",
	"#93d1a8",
	"#c9d76a",
	"#f2eee5",
	"#44aeb0",
	"#e996b0",
	"#5fc4aa",
	"#1f63b4",
	"#f0b323",
	"#f2f0ea",
	"#2f6f9f"
], a = [
	"#d7263d",
	"#f4c430",
	"#1b75bc",
	"#2a9d4b",
	"#f26b1d",
	"#ffffff"
], o = [
	"#c62828",
	"#1565c0",
	"#f9a825",
	"#2e7d32",
	"#f5f5f5",
	"#9e9e9e",
	"#212121",
	"#ef6c00"
], s = (t = e) => {
	let n = t.map(() => []);
	return r.forEach((e, t) => n[e].push(t.toString(16).padStart(2, "0"))), [
		"match",
		["downcase", [
			"slice",
			["to-string", ["get", "id"]],
			0,
			2
		]],
		...n.flatMap((e, n) => e.length ? [e, t[n]] : []),
		t[3]
	];
}, c = (e) => {
	let t = parseInt(e.slice(1), 16);
	return [
		(t >> 16 & 255) / 255,
		(t >> 8 & 255) / 255,
		(t & 255) / 255
	];
};
export { o as a, a as i, e as n, c as o, t as r, s, i as t };
