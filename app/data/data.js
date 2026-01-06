

const gifData = {
  
  gifs: [
    {
      
  id: 1,
  title: "Animação Priest",
  thumbnail: require("../../assets/thumbnails/thumb4.png"),
  fullUrl: require("../../assets/gifs/gif4.gif"),
  musicUrl: require("../../assets/musicas/IKnowLeopard-USELESS.mp3"),

    },
     {
      
  id: 2,
  title: "Animação Silver Guy",
  thumbnail: require("../../assets/thumbnails/thumb2.png"),
  fullUrl: require("../../assets/gifs/gif3.gif"),
  musicUrl: require("../../assets/musicas/IKnowLeopard-USELESS.mp3"),

    }
  ]
};
console.log('Verificando URLs de áudio:');
gifData.gifs.forEach((gif, index) => {
  if (!gif.musicUrl) {
    console.warn(`GIF ${index} (${gif.title}) está sem musicUrl`);
  }
});

export default gifData;