export type LocationId = string & { readonly __brand: "LocationId" }

export type CountryCode = "UG"

export type Region = "Central" | "Eastern" | "Northern" | "Western"

export type District =
  | "Abim" | "Adjumani" | "Agago" | "Alebtong" | "Amolatar" | "Amudat"
  | "Amuria" | "Amuru" | "Apac" | "Arua" | "Budaka" | "Bududa" | "Bugiri"
  | "Buhweju" | "Buikwe" | "Bukedea" | "Bukomansimbi" | "Bukwo" | "Bulambuli"
  | "Buliisa" | "Bundibugyo" | "Bunyangabu" | "Bushenyi" | "Busia" | "Butaleja"
  | "Butambala" | "Butebo" | "Buvuma" | "Buyende" | "Dokolo" | "Gomba"
  | "Gulu" | "Hoima" | "Ibanda" | "Iganga" | "Isingiro" | "Jinja"
  | "Kaabong" | "Kabale" | "Kabarole" | "Kaberamaido" | "Kagadi" | "Kakumiro"
  | "Kalangala" | "Kaliro" | "Kalungu" | "Kampala" | "Kamuli" | "Kamwenge"
  | "Kanungu" | "Kapchorwa" | "Kasese" | "Katakwi" | "Kayunga" | "Kibaale"
  | "Kiboga" | "Kibuku" | "Kiruhura" | "Kiryandongo" | "Kisoro" | "Kitgum"
  | "Koboko" | "Kole" | "Kotido" | "Kumi" | "Kween" | "Kyankwanzi" | "Kyegegwa"
  | "Kyenjojo" | "Kyotera" | "Lamwo" | "Lira" | "Luuka" | "Luwero" | "Lwengo"
  | "Lyantonde" | "Manafwa" | "Maracha" | "Masaka" | "Masindi" | "Mayuge"
  | "Mbale" | "Mbarara" | "Mitooma" | "Mityana" | "Moroto" | "Moyo" | "Mpigi"
  | "Mubende" | "Mukono" | "Nakapiripirit" | "Nakaseke" | "Nakasongola"
  | "Namayingo" | "Namisindwa" | "Namutumba" | "Napak" | "Nebbi" | "Ngora"
  | "Ntoroko" | "Ntungamo" | "Nwoya" | "Omoro" | "Otuke" | "Oyam" | "Pader"
  | "Pakwach" | "Pallisa" | "Rakai" | "Rubanda" | "Rubirizi" | "Rukiga"
  | "Rukungiri" | "Sembabule" | "Serere" | "Sheema" | "Sironko" | "Soroti"
  | "Tororo" | "Wakiso" | "Yumbe" | "Zombo"

export type County = string
export type SubCounty = string
export type Parish = string
export type Village = string

export interface Location {
  id: LocationId
  country: CountryCode
  region?: Region
  district: District
  county?: County
  subCounty?: SubCounty
  parish?: Parish
  village?: Village
  fullPath: string
}

export interface DistrictInfo {
  name: District
  region: Region
  population2023?: number
  areaKm2?: number
}
