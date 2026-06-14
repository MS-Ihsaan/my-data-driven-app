import Header from "./components/Header"
import Entry from "./components/Entry"
import data from "./data.js"

export default function App() {
  const entryElements = data.map((entry) => {
    return (
      <Entry 
        key = {entry.id}
        {...entry}
        // entry = {entry}
        /*
        img = {entry.img}
        title = {entry.title}
        country = {entry.country}
        googleMapsLink = {entry.googleMapsLink}
        dates = {entry.dates}
        text = {entry.text}
        */
      />
    )
  })
  return (
    <>
      <Header />
      {entryElements}
    </>
  )
}

/*
<Entry 
        img={{
          src:"https://scrimba.com/links/travel-journal-japan-image-url",
          alt:"Mount Fuji"
        }}
        title="Mount Fuji"
        country="Japan"
        googleMapsLink="https://www.google.com/maps/place/Mount+Fuji/@35.3606421,138.7170637,15z/data=!3m1!4b1!4m6!3m5!1s0x6019629a42fdc899:0xa6a1fcc916f3a4df!8m2!3d35.3606255!4d138.7273634!16zL20vMGNrczA?entry=ttu"
        dates="12 Jan, 2021 - 24 Jan, 2021"
        text="Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters (12,380 feet). Mount Fuji is the single most popular tourist site in Japan, for both Japanese and foreign tourists."
      />

      <Entry 
        img={{
          src:"https://scrimba.com/links/travel-journal-australia-image-url",
          alt:"Sydney Opera House"
        }}
        title="Sydney Opera House"
        country="Australia"
        googleMapsLink="https://www.google.com/maps/place/Sydney+Opera+House/@-33.8567799,151.2127218,17z/data=!3m1!4b1!4m6!3m5!1s0x6b12ae665e892fdd:0x3133f8d75a1ac251!8m2!3d-33.8567844!4d151.2152967!16zL20vMDZfbm0?entry=ttu&g_ep=EgoyMDI2MDYwMS4wIKXMDSoASAFQAw%3D%3D"
        dates="27 May, 2021 - 8 June, 2021"
        text="The Sydney Opera House is a multi-venue performing arts centre in Sydney, New South Wales, Australia. Located on the foreshore of Sydney Harbour, it is widely regarded as one of the world's most famous and distinctive buildings, and a masterpiece of 20th-century architecture."
      />

      <Entry 
        img={{
          src:"https://scrimba.com/links/travel-journal-norway-image-url",
          alt:"Geirangerfjord"
        }}
        title="Geirangerfjord"
        country="Norway"
        googleMapsLink="https://www.google.com/maps/place/Geirangerfjord/@62.1049045,6.9922378,12z/data=!3m1!4b1!4m6!3m5!1s0x46169d427b268c51:0xb8c99540dcc397fe!8m2!3d62.101506!4d7.0940817!16zL20vMDZ4eXFi?entry=ttu&g_ep=EgoyMDI2MDYwMS4wIKXMDSoASAFQAw%3D%3D"
        dates="01 Oct, 2021 - 18 Nov, 2021"
        text="Geirangerfjorden or Geiranger Fjord is a fjord in the Sunnmøre region of Møre og Romsdal county, Norway. It is located entirely in Stranda Municipality. It is a 15-kilometre-long branch off the Sunnylvsfjorden, which itself is a branch off the Storfjorden."
      />
*/