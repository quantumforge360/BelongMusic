import { Image } from "react-native";
const unknownTrackImage = require("assets/images/unknown_track.png");
const challenge1Image = require("assets/images/challenge1.jpg");
const challenge2Image = require("assets/images/challenge2.jpg");
const challenge3Image = require("assets/images/challenge3.jpg");
const coinsImage = require("assets/images/coins.png");
const successImage = require("assets/images/success.png");
const splashImage = require("assets/images/splash.png");

export const unknownTrackImageUri =
  Image.resolveAssetSource(unknownTrackImage).uri;
export const challenge1ImageUri = challenge1Image;
export const challenge2ImageUri = challenge2Image;
export const challenge3ImageUri = challenge3Image;
export const coinsImageUri = coinsImage;
export const splashImageUri = splashImage;
export const successImageUri = successImage;
