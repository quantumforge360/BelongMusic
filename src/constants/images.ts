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
export const challenge1ImageUri = Image.resolveAssetSource(challenge1Image).uri;
export const challenge2ImageUri = Image.resolveAssetSource(challenge2Image).uri;
export const challenge3ImageUri = Image.resolveAssetSource(challenge3Image).uri;
export const coinsImageUri = Image.resolveAssetSource(coinsImage).uri;
export const splashImageUri = Image.resolveAssetSource(splashImage).uri;
export const successImageUri = Image.resolveAssetSource(successImage).uri;
