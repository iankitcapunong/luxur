// Local assets — explicit imports so only what's used gets bundled.

// Images
import vclassVip from '../Images/vclass_vip_tower_bridge.png'
import executiveCity from '../Images/executive_city_london.png'
import atmosphere from '../Images/atmosphere.png'
import refreshmentsLineup from '../Images/refreshments_lineup.png'
import refreshments from '../Images/refreshments.png'
import longride from '../Images/longride.png'
import sclassMayfair from '../Images/5seater_sclass_mayfair.png'
import driver from '../Images/driver.png'
import luxury15 from '../Images/15seaterLuxury.png'
import seater12 from '../Images/12seater.png'
import seater15West from '../Images/15seater_westminster.png'
import sprinter from '../Images/sprinter_chelsea_bridge.png'
import airportTower from '../Images/airport_tower_bridge.png'
import vipPiccadilly from '../Images/vip_celeb_piccadilly.png'
import weddingStPauls from '../Images/wedding_st_pauls.png'
import longrideWestminster from '../Images/longride_westminster_bridge.png'
import privateAirfield from '../Images/private_airfield_london.png'
import insideCabin from '../Images/inside-s_enhanced.png'
import standard from '../Images/standard.png'
import discretion from '../Images/discretion.png'
import climate from '../Images/climate.png'

// Videos
import vidCityLoop from '../Vid/background_london_cinematic_loop.mp4'
import vidBackground from '../Vid/background.mp4'
import vidHeroSection from '../Vid/herosection.mp4'
import vidLondon from '../Vid/background_london.mp4'
import vidVision from '../Vid/vision1.mp4'
import vidMerc from '../Vid/merc.mp4'

export const IMG = {
  heroPoster: vclassVip,
  heroCar: vclassVip,
  cityNight: executiveCity,
  interiorLeather: atmosphere,
  refreshments: refreshmentsLineup,
  refreshmentsAlt: refreshments,
  cabin: refreshmentsLineup,
  road: longride,
  blackCar: sclassMayfair,
  portraitCar: vclassVip,
  chauffeur: driver,
  sustainable: luxury15,
  sprinter,
  jet: airportTower,
  wedding: weddingStPauls,
  cabinMain: insideCabin,
}

export const VID = {
  hero: vidCityLoop, // London cinematic loop
  cityLoop: vidCityLoop,
  background: vidBackground,
  heroSection: vidHeroSection,
  london: vidLondon,
  vision: vidVision,
  merc: vidMerc,
}

// Services hero slideshow
export const FLEET_SLIDES = [sclassMayfair, seater12, seater15West, luxury15]

// Cabin section inset slideshow
export const CABIN_SLIDES = [atmosphere, refreshmentsLineup, standard, discretion, climate]

// Service id → image
export const SERVICE_IMG = {
  'airport-transfers': airportTower,
  'corporate-chauffeur': executiveCity,
  'vip-celebrity': vipPiccadilly,
  'weddings-events': weddingStPauls,
  'long-distance': longrideWestminster,
  'personal-protection': driver,
  'private-airfield': privateAirfield,
}
