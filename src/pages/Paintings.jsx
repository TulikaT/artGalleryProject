import React from "react";
import Image from "../components/Image";
import "./Painting.css";

function Paintings() {
  const painting = [
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fpaintingvalley.com%2Fimages%2Fart-painting-14.jpg&f=1&nofb=1&ipt=fbe8a87654247d9211755a07eaf8b13bbc1077caf8fdbae54cb43fb9547b081c",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2F4.bp.blogspot.com%2F-HAJbHrS9FvI%2FUslN5nDXlcI%2FAAAAAAAAQYo%2FN_Bxwn8991s%2Fs1600%2Fpaintings.jpg&f=1&nofb=1&ipt=92f78cc7e745ba5300b4fcbd5428f04e506894ea4e2d7be987a727458f602d4b",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.timpacker.com%2Fwp-content%2Fuploads%2F2019%2F05%2Fthe_bright_side_36by48-1.jpg&f=1&nofb=1&ipt=3bcff58caec5010174ae2d2fe37e21cca40dd4cbb1e3ad6a529308d5fa1120df",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimages.joseartgallery.com%2F41344%2Fconversions%2Flandscape-painting-a-window-view-thumb1920.jpg&f=1&nofb=1&ipt=cfea3fd5ebbf0c55e5d5757857aa1d9def80eb0fc58506b268099aaa3621541a",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimg1.etsystatic.com%2F000%2F0%2F5629500%2Fil_fullxfull.306585063.jpg&f=1&nofb=1&ipt=6a1d9a8380fd587b8af936cc03ddef6a9813de7e4020b735886daa96e124deb8",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fmiro.medium.com%2Fv2%2Fresize%3Afit%3A1024%2F1*7Lr_wtR0vIg_Xomc9OBLlQ.png&f=1&nofb=1&ipt=3951b2b95f727fcb7b8cb402e7aeef174ee0c7f8f201d1985e35d8b350c47b92",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimg.xcitefun.net%2Fusers%2F2013%2F03%2F318557%2Cxcitefun-oil-painting-8.jpg&f=1&nofb=1&ipt=b2a2af2a6d9714a5baa9946b017abb0fdbef83974c4d9da777cef0d87189763a",
  ];
  const oil = [
    "https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fwww.freecreatives.com%2Fwp-content%2Fuploads%2F2015%2F06%2Fnature-oil-paintings-wallpaper.jpg&f=1&nofb=1&ipt=4484f97a083ad3c5ee607a65ffc499243311e34439f08064f87877f5748d377a",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwallpapers.com%2Fimages%2Ffile%2Foil-painting-background-rtb6pwevej9mlncy.jpg&f=1&nofb=1&ipt=38ba9c2809e25a91c56570cdff3974496fdcd8669164337561f736186336b027",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwebneel.com%2Fdaily%2Fsites%2Fdefault%2Ffiles%2Fimages%2Fdaily%2F10-2018%2F1-landscape-oil-painting-scenery.jpg&f=1&nofb=1&ipt=486c7fd1e7fbd8fdb9ce2278b226b3131bbea4c290f1718cc4b2d3f586fe2313",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.pinimg.com%2Foriginals%2F2c%2F39%2Fc7%2F2c39c715eb527605acc8b6db43d409c1.jpg&f=1&nofb=1&ipt=46271e89a028869fd06a3f3224f830fc1998ef5ae72ed205ab3f8ef4bb4604a8",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.peintures-tableaux.com%2Fpic%2FOil%2520Painting%2520Styles%2520on%2520Canvas%2FLandscapes%2FGarden%2F3PLS11-beautiful-landscape-garden.jpg&f=1&nofb=1&ipt=4c9b1af46dcb89e357940c9aa9318c1f95fd7843a8a2f768cc613793bdb110e1",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.mm.bing.net%2Fth%2Fid%2FOIP.92Zrlmt89vqj8J18MlFSNAHaE8%3Fpid%3DApi&f=1&ipt=6aa85863ba9229cc27dcff80b1066786cf113481d43e0635711f6520117210ec",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.pinimg.com%2Foriginals%2F68%2F83%2F75%2F688375975e2beb18c71ba765221f1787.jpg&f=1&nofb=1&ipt=aa3b5948e20a20ce7c712673ef134ce0ba17188af3c0505edb64cdffbe21f061",
  ];
  const large = [
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fobsessedwithart.com%2Fwp-content%2Fuploads%2F2021%2F05%2Flarge-wall-art-ideas-1.jpg&f=1&nofb=1&ipt=4d0bf6997c4e002d93317036d16c6463c4347bd6ca7acd9523f57d8d48df2528",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.etsystatic.com%2F6545073%2Fr%2Fil%2F6e65f9%2F1018822887%2Fil_fullxfull.1018822887_51m4.jpg&f=1&nofb=1&ipt=26f3568c0d069da312553968eafd9461466ca6600e9fcfd7a4e42a32be8e4095",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Flarge-wall.art%2Fimages%2FModern%2Ff0x1jabhsi.jpg&f=1&nofb=1&ipt=3f9d4ae197d7fa4d3165b47b77e434c702e31f54501d1bb38a7ea248ac642cf3",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi5.walmartimages.com%2Fseo%2FAABERIC-Gallery-Wrap-Canvas-Print-New-York-Cityscape-Skyline-Downtown-3-Pieces-Wall-Art-Living-Room-Large-Size-Artwork-Ready-Hang-40-x-20-Panels_a2843780-27fb-4df2-af1c-326ec38deb87.c4809472fefe60a10ae2325f85b56e78.jpeg&f=1&nofb=1&ipt=859cbebfc74439854fb922961436a48c723c12806d2b84aa9b645297e8ae6701",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi2.wp.com%2Fi.etsystatic.com%2F7812156%2Fr%2Fil%2Fde7423%2F2201230364%2Fil_fullxfull.2201230364_b8xd.jpg&f=1&nofb=1&ipt=3541e80f3950e17811b0976846b21b97e18ab734310db3092cdf9f7e60d6cfd0",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fworksheets.clipart-library.com%2Fimages2%2Fgold-printable-wall-art%2Fgold-printable-wall-art-13.jpg&f=1&nofb=1&ipt=6a3e0999f1fc835c737cf398540950230361611b151ad8d5e8a056a83940412a",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0145%2F9109%2F8944%2Fproducts%2FCanvas_painting_Extra_large_wall_art_Big_canvas_art_L652-7_1500x.jpg%3Fv%3D1572244429&f=1&nofb=1&ipt=7543c07cbdc07262732a626d2bfc3e7e1b78f162ab48c0f3fa23158b6e011cc3",
  ];
  const land = [
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwebneel.com%2Fdaily%2Fsites%2Fdefault%2Ffiles%2Fimages%2Fdaily%2F10-2018%2F11-landscape-artwork-oil-painting-scenery-arteet.jpg&f=1&nofb=1&ipt=9577b686890757d5ba8cc2abd793ab5c3ef537169bfb70dc427c5c0facb18a51",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.topalski.com%2Fwp-content%2Fuploads%2F2016%2F04%2FFine-Art-Eventide-Sea-and-Waves-Original-Oil-Painting-on-Canvas-by-artist-Darko-Topalski1.jpg&f=1&nofb=1&ipt=077bffb5ee66518a80b09907f6119cd956911fb032ec10f9df8db755943b6737",
    "https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fwebneel.com%2Fdaily%2Fsites%2Fdefault%2Ffiles%2Fimages%2Fdaily%2F03-2015%2Fbeautiful%2520landscape%2520oil%2520paintings.jpg&f=1&nofb=1&ipt=6ce9c291818e547626282b8551c1f384702d22ae9e35dcae5dd6661d53c347d7",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fcdna.artstation.com%2Fp%2Fassets%2Fimages%2Fimages%2F042%2F259%2F916%2Flarge%2Fleonid-afremov-romantic-sunset-oil-painting-on-canvas.jpg%3F1634024094&f=1&nofb=1&ipt=47136201f0b1cea30006028c87420829dc4a7d76a4156333761041bee7a857cd",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.etsystatic.com%2F5711041%2Fr%2Fil%2F6b2634%2F1739647487%2Fil_fullxfull.1739647487_nvd7.jpg&f=1&nofb=1&ipt=d4845719c8023a84017860432348be54a2e46530440f07a8a86dcbdde1d24d04",
    "https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Foilpaintingcentre.com%2Fpic%2F201202271330321528875.jpg&f=1&nofb=1&ipt=e6a36e93ba4a005643d7876475362610ec717c0552a09bb8c29d5aa507514bc4",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwallpaperaccess.com%2Ffull%2F230569.jpg&f=1&nofb=1&ipt=6501167c302e84fcfe96207fd316c4dcee801cd011106c01d109c4885f62ea23",
  ];
  const modern = [
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fsoulspaze.com%2Fwp-content%2Fuploads%2F2023%2F05%2FNew-Modern-Figures-B.jpeg&f=1&nofb=1&ipt=13b5ff49db2b23a01f08c61d25e29cde41d37076e6e4e1d0458ee7c50ec98e44",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.pinimg.com%2Foriginals%2Ff9%2F3a%2F71%2Ff93a7181ca89f814f90eefc734f4b3da.jpg&f=1&nofb=1&ipt=addc430ace40a4be6e9d551163a2107bf8d3a721e69cfb4256167979ded93244",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.kormediagroup.com%2Fwp-content%2Fuploads%2F2020%2F01%2F10.jpg&f=1&nofb=1&ipt=ba6ca92762a5c2b51fd9c3511968197bcaa8523888f24463f55d446ba9a1d213",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.pinimg.com%2Foriginals%2Fe3%2F6a%2Fff%2Fe36affadb311380da32114171b8d684c.jpg&f=1&nofb=1&ipt=7055bc2cc2f0808290ee8915a436be38c50c9a5ed391029e7731cfde189d6e04",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.6depXq5qs3ZDjV2ifYCkUAHaFj%3Fpid%3DApi&f=1&ipt=35790229b827a8cebf5793f80efabf4ed7f2c169b339cf687a3a2a35fcbdfcce&ipo=images",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fcdn.mos.cms.futurecdn.net%2F4UHfyJBdz3YVtvkgS3cnPS.jpg&f=1&nofb=1&ipt=b8206d71ef7d40517999c90dbf167a54eefb49cf327045a0a3b949f259c9ff7f",
    "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fcdn2.oceansbridge.com%2F2019%2F05%2F17211906%2FThe-Annunciation-of-the-Virgin-Mary-Harald-Slott-M%25C3%25B8ller-Oil-Painting.jpg&f=1&nofb=1&ipt=7ff093defcbed5443ae1f52ff0c2d24b709e1f9d5efb7f7156522bf9534cd352",
  ];

  return (
    <section className="paintings">
      <section className="painting">
        <h2>Paintings</h2>
        <div className="paint">
          {painting.map((item, key) => {
            return <Image img={item} key={key} />;
          })}
        </div>
      </section>
      <section className="oilPainting">
        <h2>Oil Paintings</h2>
        <div className="paint">
          {oil.map((item, key) => {
            return <Image img={item} key={key} />;
          })}
        </div>
      </section>
      <section className="Largework">
        <h2>Large Art works</h2>
        <div className="paint">
          {large.map((item, key) => {
            return <Image img={item} key={key} />;
          })}
        </div>
      </section>
      <section className="landscape">
        <h2>Landscape</h2>
        <div className="paint">
        {land.map((item, key) => {
          return <Image img={item} key={key} />;
        })}</div>
      </section>

      <section className="modern-art">
        <h2>Modern Arts</h2>
        <div className="paint">
          {modern.map((item, key) => {
            return <Image img={item} key={key} />;
          })}
        </div>
      </section>
    </section>
  );
}

export default Paintings;
