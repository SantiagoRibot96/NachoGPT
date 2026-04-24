import { responses } from "../data/responses";

export function getResponse() {
    return random(responses);
}

function random(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}