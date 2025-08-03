import React from 'react';
import './HomePage.css'
import Card from '../components/Card';
import Image from '../components/Image';
import Button from '../components/Button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'

function HomePage() {
  const imgs = [
    'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.7yegS9409-0UAqWfW0B0ZgHaJQ%3Fpid%3DApi&f=1&ipt=ec653ffd277255103bba32a57e4e28da6134c4f49069c9e2f1ed4fc15a6b6d5f&ipo=images',
    'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2F3.bp.blogspot.com%2F-a4H26t47SkY%2FUE9yXehTh3I%2FAAAAAAAAAHw%2F3HH2YbHS7jM%2Fs1600%2F11427_Paintings_NiceFun_583_1%2B(1).jpg&f=1&nofb=1&ipt=33722329fcb7525ef03f01fb29f432de607536272491917f33d2867b88b8a96a',
    'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.desicomments.com%2Fwp-content%2Fuploads%2F2017%2F02%2FAmazing-Painting-Pic.jpg&f=1&nofb=1&ipt=cc2c89907fa6a412079d6e5c213940e7ec2b59a79cb5f1334e8b6de2ddd8e9e2',
    'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimg.staticmb.com%2Fmbcontent%2Fimages%2Fcrop%2Fuploads%2F2024%2F5%2Fbest-paintings-for-home_0_1200.jpg&f=1&nofb=1&ipt=08856d7517e660d87ce3e40d926b9b41e346991917ca7dcf4ba11836f96a2761',
  ];
  const newArrival = [
    'https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fthewowstyle.com%2Fwp-content%2Fuploads%2F2015%2F01%2Fart-artsaus-painting-drawing.jpg&f=1&nofb=1&ipt=006fc7e4ca89a487e696dc3f0893ea9cf68b2507137f7007d94bc1793b001f29',
    'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.MQUFrAIPytgLUYFw1wUBzwHaE4%3Fpid%3DApi&f=1&ipt=d3435be7c2cbe076ed5a7d394fc9b4bf32543867f574892d8271e33db5f8fc4d',
    'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.etsystatic.com%2F17358183%2Fr%2Fil%2F65b9f1%2F4561280426%2Fil_fullxfull.4561280426_r21x.jpg&f=1&nofb=1&ipt=2d085f969504ab237067fee4262b2cd809686ec88614549e127dda11a521b94e',
    'https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F_IO5ZlkkR_6w%2FTNGDUf3bLRI%2FAAAAAAAAAE0%2FNp9z9TAtceM%2Fs1600%2F09.jpg&f=1&nofb=1&ipt=0898a6f4f016400c8349c9f1b59c5b018674cb10145efb7059ec1e0801d99c2e',
    'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.TO4TSWBRwXbD2FE8me89GwHaE7%3Fpid%3DApi&f=1&ipt=e9fd0fc822a7c5c7aa41566f6e30572cc46fe28343befeb61fb435170e5e210c',
    'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwallpapers.com%2Fimages%2Ffeatured%2F0h8d1xcpd3cn49uy.jpg&f=1&nofb=1&ipt=10173dae836d2f29dfe3f3791ffca6db3c897228a40473ad5314534a1eddf10c'
  ];
  const deals = [
    'https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fartweheart.com%2Fwp-content%2Fuploads%2F2016%2F07%2Ffamous-colorful-abstract-paintings-gallery.jpg&f=1&nofb=1&ipt=a1c610a0bfe52be4aebd336ddb06a9921e49a160cf7b76b4cbddc2281122ba68',
    'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.topteny.com%2Fwp-content%2Fuploads%2F2015%2F02%2Fxla169.jpg&f=1&nofb=1&ipt=68676cfc2a1e5768879c44314444343ddc1cf5240e5977c9e714914ef8b3b859',
    'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.singulart.com%2Fblog%2Fwp-content%2Fuploads%2F2023%2F11%2FJuan-Gris-cubism-1140x760.jpg&f=1&nofb=1&ipt=2f4d8762a6516e39b4b162b6c318ff21f2fd980773be605c195555ca4db3ffbf',
    'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fstatic1.squarespace.com%2Fstatic%2F5257ddf9e4b033e8d6d0ff05%2Ft%2F532376bce4b0556272c36aa1%2F1394833092542%2FMother%2BTeresa%2BOriginal%2BFine%2BArt%2BOil%2BPainting%2Bby%2BCelebrity%2B%2526%2BCorporate%2BArtist%2BDerek%2BRussell&f=1&nofb=1&ipt=46c721dc663a60ea81227b4dcc98ea2934f08f949ec1844bf92fb712cbf752ee',
    'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.etsystatic.com%2F18580417%2Fr%2Fil%2Fe757ba%2F3042175350%2Fil_fullxfull.3042175350_cmfm.jpg&f=1&nofb=1&ipt=ed497827932de5cf3218a50170ef74831b7d3334b44cf88183e41ec2b6df2b4a',
    'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimages.fineartamerica.com%2Fimages%2Fartworkimages%2Fmediumlarge%2F1%2Flady-in-a-garden-edward-blair-leighton.jpg&f=1&nofb=1&ipt=8d87bed3cda8bdbb27c14335023fe86c6987d5d3ee1a80f68e67d421cfed542f'
  ];


  return (
    <div className='home'>
      <div className='discover'>
        <div className='vertical'></div>
        <div className='container'>
        <div className='photos'>
          <div className='up'>
            <Image img={imgs[0]}/>
            <Image img={imgs[1]}/>
          </div>
          <div className='down'>
            <Image img={imgs[2]}/>
            <Image img={imgs[3]}/>
          </div>
        </div>
        <div className='promo'>
          <h1> DISCOVER ART YOU LOVE!</h1>
          <ul>
            <li>Paintng</li>
            <li>Landscape</li>
            <li>Modern Art</li>
            <li>Oil Panting</li>
            <li>Large work</li>
          </ul>
          <Button text={'Browse Collection'}/>
        </div>
        </div>
        <div className='vertical'></div>
      </div>
      <hr className='horizontal' />
      <div className='newArrivals arrival'>
        <h2>New Arrivals</h2>
        <div className='new'>
          {
            newArrival.map((item, key)=>{
              return <Image key={key} img={item}/>
            })
          }
        </div>
      </div>
      <hr className='horizontal' />
      <div className='newArrivals'>
        <h2>Art On Deal</h2>
        <div className='new'>
          {
            deals.map((item,key)=>{
              return <Image key={key} img={item} />
            })
          }
        </div>
      </div>
      <hr className='horizontal' />
      <div className='newsletter'>
        <h2>Subscribe to our Newsletter</h2>
        <div className='Email'>
          <div className='input-div'>
        <input type="text" name="" id="text" placeholder='Email?'/>
        <FontAwesomeIcon icon="fa-solid fa-envelope" className='env' />
        
        </div>
        <Button text={'Subscribe!'}/>
        </div>
      </div>
      <div className='testimonials'>
        <h2>Testimonials</h2>
        <div className='reviews'>
          <div className='review'>
            <p>"Art Gallery has an exceptional eye for detail. The painting I received was more stunning in person, and the delivery was prompt and secure. It truly felt like owning a piece of Indian culture. Will definitely come back for more!"</p>
            <h3> ⭐️⭐️⭐️⭐️⭐️</h3>
            <h4>Ananya – Happy Client</h4>
          </div>
          <div className='review'>
            <p>"I’m thrilled with my purchase from  Art Gallery. The website is beautifully curated and made the buying experience a breeze. From order to delivery, everything was seamless. A perfect place to discover unique and soulful artworks."</p>
            <h3> ⭐️⭐️⭐️⭐️⭐️</h3>
            <h4>Rohan – Happy Client</h4>
          </div>
          <div className='review'>
            <p>"I’m thrilled with my purchase from Art Gallery. The website is beautifully curated and made the buying experience a breeze. From order to delivery, everything was seamless. A perfect place to discover unique and soulful artworks."</p>
            <h3> ⭐️⭐️⭐️⭐️⭐️</h3>
            <h4>Meera – Happy Client</h4>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HomePage