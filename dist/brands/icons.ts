export type IconsId =
  | "yapstone"
  | "worldpay"
  | "trustpayments"
  | "tokenex"
  | "recaptcha"
  | "qualpay"
  | "openbyte"
  | "kount"
  | "gpayments"
  | "flexpay"
  | "epx"
  | "cwams"
  | "clearhaus"
  | "checkout"
  | "chargie"
  | "chargie-head"
  | "chargehive"
  | "bottomline"
  | "adyen";

export type IconsKey =
  | "Yapstone"
  | "Worldpay"
  | "Trustpayments"
  | "Tokenex"
  | "Recaptcha"
  | "Qualpay"
  | "Openbyte"
  | "Kount"
  | "Gpayments"
  | "Flexpay"
  | "Epx"
  | "Cwams"
  | "Clearhaus"
  | "Checkout"
  | "Chargie"
  | "ChargieHead"
  | "Chargehive"
  | "Bottomline"
  | "Adyen";

export enum Icons {
  Yapstone = "yapstone",
  Worldpay = "worldpay",
  Trustpayments = "trustpayments",
  Tokenex = "tokenex",
  Recaptcha = "recaptcha",
  Qualpay = "qualpay",
  Openbyte = "openbyte",
  Kount = "kount",
  Gpayments = "gpayments",
  Flexpay = "flexpay",
  Epx = "epx",
  Cwams = "cwams",
  Clearhaus = "clearhaus",
  Checkout = "checkout",
  Chargie = "chargie",
  ChargieHead = "chargie-head",
  Chargehive = "chargehive",
  Bottomline = "bottomline",
  Adyen = "adyen",
}

export const ICONS_CODEPOINTS: { [key in Icons]: string } = {
  [Icons.Yapstone]: "61697",
  [Icons.Worldpay]: "61698",
  [Icons.Trustpayments]: "61699",
  [Icons.Tokenex]: "61700",
  [Icons.Recaptcha]: "61701",
  [Icons.Qualpay]: "61702",
  [Icons.Openbyte]: "61703",
  [Icons.Kount]: "61704",
  [Icons.Gpayments]: "61705",
  [Icons.Flexpay]: "61706",
  [Icons.Epx]: "61707",
  [Icons.Cwams]: "61708",
  [Icons.Clearhaus]: "61709",
  [Icons.Checkout]: "61710",
  [Icons.Chargie]: "61711",
  [Icons.ChargieHead]: "61712",
  [Icons.Chargehive]: "61713",
  [Icons.Bottomline]: "61714",
  [Icons.Adyen]: "61715",
};
