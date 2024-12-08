import fr from "./fr";
import en from "./en";

const translation = navigator.language.includes("fr") ? fr : en;

export default translation;