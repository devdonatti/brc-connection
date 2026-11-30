// Lista de temas del reproductor ("DVD" de 30 temas que pidió el cliente).
// Para cada tema completá `artista` y `titulo`: el reproductor los muestra en dos renglones en negrita.
// Si quedan vacíos se muestra "Tema 01", "Tema 02", etc.
// Los archivos están en /public/songs.
const temas = [
  { artista: "", titulo: "" }, // 01
  { artista: "", titulo: "" }, // 02
  { artista: "", titulo: "" }, // 03
  { artista: "", titulo: "" }, // 04
  { artista: "", titulo: "" }, // 05
  { artista: "", titulo: "" }, // 06
  { artista: "", titulo: "" }, // 07
  { artista: "", titulo: "" }, // 08
  { artista: "", titulo: "" }, // 09
  { artista: "", titulo: "" }, // 10
  { artista: "", titulo: "" }, // 11
  { artista: "", titulo: "" }, // 12
  { artista: "", titulo: "" }, // 13
  { artista: "", titulo: "" }, // 14
  { artista: "", titulo: "" }, // 15
  { artista: "", titulo: "" }, // 16
  { artista: "", titulo: "" }, // 17
  { artista: "", titulo: "" }, // 18
  { artista: "", titulo: "" }, // 19
  { artista: "", titulo: "" }, // 20
  { artista: "", titulo: "" }, // 21
  { artista: "", titulo: "" }, // 22
  { artista: "", titulo: "" }, // 23
  { artista: "", titulo: "" }, // 24
  { artista: "", titulo: "" }, // 25
  { artista: "", titulo: "" }, // 26
  { artista: "", titulo: "" }, // 27
  { artista: "", titulo: "" }, // 28
  { artista: "", titulo: "" }, // 29
  { artista: "", titulo: "" }, // 30
];

export const canciones = temas.map((t, i) => {
  const n = i + 1;
  const num = String(n).padStart(2, "0");
  return {
    numero: num,
    artista: t.artista,
    titulo: t.titulo || `Tema ${num}`,
    file: `/songs/${num}-cancion-${n}.mp3`,
  };
});
