window.__ModuleLoader__.load({ id: "dsh-side-exercise", factory(require) {
  const module = { exports: {} };
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// client.js
var client_exports = {};
__export(client_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(client_exports);
var import_react4 = require("react");

// activities.js
var ACTIVITY_IDS = Object.freeze([
  "walk",
  "shoulders",
  "chin-tuck",
  "neck-turn",
  "neck-side",
  "scapular",
  "cross-arm",
  "seated-twist",
  "seated-march",
  "ankle-flex",
  "sit-stand"
]);
var activityMessages = {
  zh: {
    "activity-walk-title": "\u8D77\u8EAB\u77ED\u8D70",
    "activity-walk-setup": "\u5148\u770B\u4E00\u773C\u811A\u8FB9\uFF0C\u9009\u4E00\u6BB5\u6CA1\u6709\u969C\u788D\u7684\u8D70\u9053\u3002",
    "activity-walk-step1": "\u6162\u6162\u8D77\u8EAB\uFF0C\u7AD9\u7A33\u540E\u518D\u8FC8\u6B65\u3002",
    "activity-walk-step2": "\u5728\u5DE5\u4F4D\u9644\u8FD1\u6309\u8212\u670D\u7684\u6B65\u901F\u8D70\u4E00\u8D70\u3002",
    "activity-walk-step3": "\u53EF\u4EE5\u8D70 2\u20133 \u5206\u949F\uFF0C\u4E5F\u53EF\u4EE5\u968F\u65F6\u7ED3\u675F\u3002",
    "activity-walk-prompt": "\u8D77\u6765\u8D70\u4E00\u8D70\uFF1F",
    "activity-shoulders-title": "\u8F7B\u67D4\u8F6C\u80A9",
    "activity-shoulders-setup": "\u7AD9\u7A33\uFF0C\u6216\u5728\u7A33\u56FA\u65E0\u8F6E\u7684\u6905\u5B50\u4E0A\u5750\u76F4\u3002\u8BA9\u53CC\u81C2\u81EA\u7136\u5782\u4E0B\u3002",
    "activity-shoulders-step1": "\u53CC\u80A9\u8F7B\u8F7B\u5F80\u4E0A\u63D0\u4E00\u70B9\u3002",
    "activity-shoulders-step2": "\u53CC\u80A9\u6162\u6162\u5411\u540E\u7ED5\uFF0C\u518D\u5411\u4E0B\u653E\u677E\uFF0C\u753B\u4E00\u4E2A\u5C0F\u5708\u3002",
    "activity-shoulders-step3": "\u6309\u8212\u670D\u7684\u5E45\u5EA6\u518D\u7ED5\u51E0\u5708\uFF0C\u7136\u540E\u653E\u677E\u3002",
    "activity-shoulders-prompt": "\u8F6C\u8F6C\u80A9\uFF0C\u653E\u677E\u4E00\u4E0B\uFF1F",
    "activity-chin-tuck-title": "\u4E0B\u5DF4\u8F7B\u6536",
    "activity-chin-tuck-setup": "\u7AD9\u7A33\uFF0C\u6216\u5728\u7A33\u56FA\u65E0\u8F6E\u7684\u6905\u5B50\u4E0A\u5750\u76F4\u3002\u653E\u677E\u53CC\u80A9\uFF0C\u5E73\u89C6\u524D\u65B9\u3002",
    "activity-chin-tuck-step1": "\u5934\u8F7B\u8F7B\u5411\u540E\u5E73\u79FB\u4E00\u70B9\uFF0C\u4E0B\u5DF4\u81EA\u7136\u8DDF\u7740\u6536\u56DE\u3002",
    "activity-chin-tuck-step2": "\u4FDD\u6301\u89C6\u7EBF\u5E73\u76F4\uFF0C\u4E0D\u4F4E\u5934\u4E5F\u4E0D\u4EF0\u5934\u3002",
    "activity-chin-tuck-step3": "\u7F13\u6162\u56DE\u5230\u6B63\u4E2D\u3002\u89C9\u5F97\u8212\u670D\u7684\u8BDD\uFF0C\u53EF\u4EE5\u518D\u505A\u51E0\u6B21\u3002",
    "activity-chin-tuck-prompt": "\u8BD5\u8BD5\u8F7B\u6536\u4E0B\u5DF4\uFF1F",
    "activity-neck-turn-title": "\u5DE6\u53F3\u8F6C\u5934",
    "activity-neck-turn-setup": "\u7AD9\u7A33\uFF0C\u6216\u5728\u7A33\u56FA\u65E0\u8F6E\u7684\u6905\u5B50\u4E0A\u5750\u76F4\u3002\u653E\u677E\u53CC\u80A9\uFF0C\u8138\u671D\u524D\u3002",
    "activity-neck-turn-step1": "\u80A9\u8180\u4FDD\u6301\u671D\u524D\uFF0C\u6162\u6162\u628A\u9F3B\u5C16\u8F6C\u5411\u4E00\u4FA7\u3002",
    "activity-neck-turn-step2": "\u8F6C\u5230\u8212\u670D\u7684\u4F4D\u7F6E\u5C31\u6162\u6162\u56DE\u6B63\u3002",
    "activity-neck-turn-step3": "\u7528\u540C\u6837\u7684\u65B9\u5F0F\u8F6C\u5411\u53E6\u4E00\u4FA7\uFF0C\u518D\u56DE\u6B63\u3002",
    "activity-neck-turn-prompt": "\u8F7B\u8F7B\u8F6C\u8F6C\u5934\uFF1F",
    "activity-neck-side-title": "\u9888\u4FA7\u4F38\u5C55",
    "activity-neck-side-setup": "\u7AD9\u7A33\uFF0C\u6216\u5728\u7A33\u56FA\u65E0\u8F6E\u7684\u6905\u5B50\u4E0A\u5750\u76F4\u3002\u8138\u671D\u524D\uFF0C\u53CC\u81C2\u81EA\u7136\u5782\u4E0B\u3002",
    "activity-neck-side-step1": "\u628A\u4E00\u4FA7\u8033\u6735\u8F7B\u8F7B\u9760\u5411\u540C\u4FA7\u80A9\u8180\uFF0C\u80A9\u8180\u4FDD\u6301\u653E\u677E\u3002",
    "activity-neck-side-step2": "\u503E\u5230\u8212\u670D\u7684\u5E45\u5EA6\u5C31\u597D\uFF0C\u624B\u4E0D\u7528\u78B0\u5934\u6216\u65BD\u538B\u3002",
    "activity-neck-side-step3": "\u628A\u5934\u6162\u6162\u6446\u6B63\uFF0C\u518D\u6362\u53E6\u4E00\u4FA7\u3002",
    "activity-neck-side-prompt": "\u8F7B\u8F7B\u6D3B\u52A8\u4E00\u4E0B\u9888\u4FA7\uFF1F",
    "activity-scapular-title": "\u80A9\u80DB\u8F7B\u6536",
    "activity-scapular-setup": "\u7AD9\u7A33\uFF0C\u6216\u5728\u7A33\u56FA\u65E0\u8F6E\u7684\u6905\u5B50\u4E0A\u5750\u76F4\u3002\u53CC\u81C2\u81EA\u7136\u5782\u4E0B\u3002",
    "activity-scapular-step1": "\u8BA9\u80CC\u90E8\u7684\u4E24\u5757\u80A9\u80DB\u9AA8\u8F7B\u8F7B\u5411\u4E2D\u95F4\u9760\u8FD1\u4E00\u70B9\u3002",
    "activity-scapular-step2": "\u5E45\u5EA6\u5C0F\u4E00\u70B9\uFF0C\u80A9\u8180\u653E\u4F4E\uFF0C\u4FDD\u6301\u81EA\u7136\u547C\u5438\u3002",
    "activity-scapular-step3": "\u6162\u6162\u677E\u5F00\u3002\u89C9\u5F97\u8212\u670D\u7684\u8BDD\uFF0C\u53EF\u4EE5\u518D\u505A\u51E0\u6B21\u3002",
    "activity-scapular-prompt": "\u8F7B\u8F7B\u6536\u4E00\u4E0B\u80A9\u80DB\uFF1F",
    "activity-cross-arm-title": "\u6A2A\u81C2\u4F38\u5C55",
    "activity-cross-arm-setup": "\u7AD9\u7A33\uFF0C\u786E\u8BA4\u80F8\u524D\u548C\u8EAB\u4FA7\u6709\u8DB3\u591F\u7684\u6D3B\u52A8\u7A7A\u95F4\u3002",
    "activity-cross-arm-step1": "\u62AC\u8D77\u4E00\u53EA\u624B\u81C2\uFF0C\u8F7B\u8F7B\u6A2A\u8FC7\u80F8\u524D\u3002",
    "activity-cross-arm-step2": "\u53E6\u4E00\u53EA\u624B\u8F7B\u6258\u8098\u4E0A\u65B9\u7684\u4E0A\u81C2\u3002\u80A9\u8180\u653E\u677E\uFF0C\u6709\u4E00\u70B9\u62C9\u4F38\u611F\u5C31\u597D\u3002",
    "activity-cross-arm-step3": "\u677E\u624B\uFF0C\u653E\u4E0B\u624B\u81C2\uFF0C\u518D\u6362\u8FB9\u3002",
    "activity-cross-arm-prompt": "\u4F38\u5C55\u4E00\u4E0B\u80A9\u8180\uFF1F",
    "activity-seated-twist-title": "\u5750\u59FF\u8F6C\u4F53",
    "activity-seated-twist-setup": "\u5728\u7A33\u56FA\u65E0\u8F6E\u7684\u6905\u5B50\u4E0A\u5750\u76F4\uFF0C\u53CC\u811A\u8E29\u5730\uFF0C\u8EAB\u4FA7\u7559\u51FA\u7A7A\u95F4\u3002",
    "activity-seated-twist-step1": "\u53CC\u81C2\u8F7B\u642D\u5728\u80F8\u524D\uFF0C\u9ACB\u90E8\u671D\u524D\u3002",
    "activity-seated-twist-step2": "\u53CC\u811A\u4FDD\u6301\u7740\u5730\uFF0C\u4E0A\u534A\u8EAB\u6162\u6162\u8F6C\u5411\u4E00\u4FA7\uFF0C\u8F6C\u5230\u8212\u670D\u7684\u4F4D\u7F6E\u5C31\u597D\u3002",
    "activity-seated-twist-step3": "\u6162\u6162\u56DE\u5230\u6B63\u4E2D\uFF0C\u518D\u6362\u8FB9\u505A\u4E00\u6B21\u3002",
    "activity-seated-twist-prompt": "\u5750\u7740\u8F7B\u8F7B\u8F6C\u4E2A\u8EAB\uFF1F",
    "activity-seated-march-title": "\u5750\u59FF\u62AC\u819D",
    "activity-seated-march-setup": "\u7528\u7A33\u56FA\u65E0\u8F6E\u7684\u6905\u5B50\uFF0C\u53CC\u811A\u8E29\u5730\u3002\u79BB\u5F00\u684C\u6CBF\u4E0B\u65B9\uFF0C\u7ED9\u819D\u76D6\u548C\u811A\u7559\u51FA\u7A7A\u95F4\u3002",
    "activity-seated-march-step1": "\u4E0A\u8EAB\u5750\u76F4\uFF0C\u53EF\u4EE5\u8F7B\u6276\u6905\u5EA7\u4E24\u4FA7\u3002",
    "activity-seated-march-step2": "\u4FDD\u6301\u819D\u76D6\u5F2F\u66F2\uFF0C\u8F7B\u62AC\u4E00\u4FA7\u819D\u76D6\uFF0C\u8BA9\u811A\u5FAE\u5FAE\u79BB\u5730\u3002\u53E6\u4E00\u53EA\u811A\u7EE7\u7EED\u8E29\u5730\u3002",
    "activity-seated-march-step3": "\u628A\u811A\u6162\u6162\u653E\u56DE\u5730\u9762\uFF0C\u518D\u6362\u8FB9\u3002",
    "activity-seated-march-prompt": "\u5750\u7740\u62AC\u62AC\u819D\uFF1F",
    "activity-ankle-flex-title": "\u5750\u59FF\u8E1D\u5C48\u4F38",
    "activity-ankle-flex-setup": "\u5728\u7A33\u56FA\u65E0\u8F6E\u7684\u6905\u5B50\u4E0A\u5750\u76F4\u3002\u907F\u5F00\u684C\u6CBF\uFF0C\u786E\u8BA4\u811A\u524D\u65B9\u591F\u7A7A\u3002",
    "activity-ankle-flex-step1": "\u8F7B\u6276\u6905\u5EA7\u4E24\u4FA7\uFF0C\u5C06\u4E00\u6761\u817F\u5F80\u524D\u4F38\uFF0C\u811A\u7A0D\u79BB\u5730\uFF0C\u819D\u76D6\u7559\u4E00\u70B9\u5F2F\u3002",
    "activity-ankle-flex-step2": "\u811A\u5C16\u8F7B\u8F7B\u5411\u524D\u4F38\uFF0C\u518D\u671D\u81EA\u5DF1\u52FE\u56DE\uFF0C\u5E45\u5EA6\u4EE5\u8212\u670D\u4E3A\u51C6\u3002",
    "activity-ankle-flex-step3": "\u811A\u6162\u6162\u653E\u56DE\u5730\u9762\uFF0C\u518D\u6362\u53E6\u4E00\u53EA\u811A\u3002",
    "activity-ankle-flex-prompt": "\u5750\u7740\u52A8\u52A8\u811A\u8E1D\uFF1F",
    "activity-sit-stand-title": "\u6905\u5B50\u5750\u7AD9",
    "activity-sit-stand-setup": "\u9009\u7A33\u56FA\u3001\u65E0\u8F6E\u3001\u4E0D\u4F1A\u6ED1\u52A8\u7684\u6905\u5B50\u3002\u6905\u5B50\u524D\u65B9\u548C\u811A\u8FB9\u8981\u7559\u7A7A\u3002",
    "activity-sit-stand-step1": "\u5750\u5728\u6905\u5EA7\u9760\u524D\u7684\u4F4D\u7F6E\uFF0C\u53CC\u811A\u5206\u5F00\u7EA6\u4E0E\u9ACB\u540C\u5BBD\uFF0C\u8E29\u5B9E\u5730\u9762\u3002",
    "activity-sit-stand-step2": "\u4E0A\u8EAB\u7A0D\u5411\u524D\u503E\uFF0C\u773C\u775B\u770B\u524D\u65B9\uFF0C\u7528\u53CC\u817F\u6162\u6162\u7AD9\u8D77\u6765\u3002",
    "activity-sit-stand-step3": "\u7AD9\u7A33\u540E\uFF0C\u5C48\u9ACB\u5C48\u819D\uFF0C\u6162\u6162\u5750\u56DE\u6905\u5B50\u3002",
    "activity-sit-stand-prompt": "\u4ECE\u6905\u5B50\u4E0A\u8D77\u6765\u7AD9\u4E00\u7AD9\uFF1F"
  },
  en: {
    "activity-walk-title": "Short walk",
    "activity-walk-setup": "Check the space around your feet and pick a clear route.",
    "activity-walk-step1": "Get up slowly and steady yourself before taking a step.",
    "activity-walk-step2": "Walk near your desk at an easy pace.",
    "activity-walk-step3": "Try 2\u20133 minutes if you like. You can stop whenever you want.",
    "activity-walk-prompt": "Time for a short walk?",
    "activity-shoulders-title": "Gentle shoulder rolls",
    "activity-shoulders-setup": "Stand steady or sit tall on a stable chair without wheels. Let your arms hang loose.",
    "activity-shoulders-step1": "Lift both shoulders a little.",
    "activity-shoulders-step2": "Guide your shoulders gently back and down to trace a small circle.",
    "activity-shoulders-step3": "Make a few more easy circles, then relax.",
    "activity-shoulders-prompt": "Try a few gentle shoulder rolls?",
    "activity-chin-tuck-title": "Gentle chin tuck",
    "activity-chin-tuck-setup": "Stand steady or sit tall on a stable chair without wheels. Relax your shoulders and look ahead.",
    "activity-chin-tuck-step1": "Slide your head straight back a little. Let your chin move back with it.",
    "activity-chin-tuck-step2": "Keep your gaze level without tipping your head down or up.",
    "activity-chin-tuck-step3": "Ease back to the starting position. Repeat a few times if it feels comfortable.",
    "activity-chin-tuck-prompt": "Try a gentle chin tuck?",
    "activity-neck-turn-title": "Side-to-side head turns",
    "activity-neck-turn-setup": "Stand steady or sit tall on a stable chair without wheels. Relax your shoulders and face forward.",
    "activity-neck-turn-step1": "Keep your shoulders facing forward as you slowly turn your nose to one side.",
    "activity-neck-turn-step2": "Turn only as far as feels easy, then come back to centre.",
    "activity-neck-turn-step3": "Do the same on the other side, then face forward again.",
    "activity-neck-turn-prompt": "Try a gentle head turn?",
    "activity-neck-side-title": "Side neck stretch",
    "activity-neck-side-setup": "Stand steady or sit tall on a stable chair without wheels. Face forward and let your arms hang loose.",
    "activity-neck-side-step1": "Let one ear drift toward the shoulder on that side. Keep the shoulder relaxed.",
    "activity-neck-side-step2": "Keep the tilt comfortable and leave your hands off your head.",
    "activity-neck-side-step3": "Slowly bring your head upright, then switch sides.",
    "activity-neck-side-prompt": "Try an easy side neck stretch?",
    "activity-scapular-title": "Shoulder blade squeeze",
    "activity-scapular-setup": "Stand steady or sit tall on a stable chair without wheels. Let your arms hang loose.",
    "activity-scapular-step1": "Gently draw your shoulder blades a little closer together.",
    "activity-scapular-step2": "Keep it small, with your shoulders low and your breathing easy.",
    "activity-scapular-step3": "Release slowly. Repeat a few times if it feels comfortable.",
    "activity-scapular-prompt": "Try drawing your shoulder blades together?",
    "activity-cross-arm-title": "Cross-body shoulder stretch",
    "activity-cross-arm-setup": "Stand steady with room in front of you and on both sides.",
    "activity-cross-arm-step1": "Lift one arm and bring it gently across your chest.",
    "activity-cross-arm-step2": "Use your other hand to support the upper arm just above the elbow. Relax your shoulder and aim for a mild stretch.",
    "activity-cross-arm-step3": "Let go, lower your arm and switch sides.",
    "activity-cross-arm-prompt": "Stretch your shoulders for a moment?",
    "activity-seated-twist-title": "Seated twist",
    "activity-seated-twist-setup": "Sit tall on a stable chair without wheels. Plant both feet and leave some room at your sides.",
    "activity-seated-twist-step1": "Rest your arms across your chest with your hips facing forward.",
    "activity-seated-twist-step2": "Keep both feet down as you slowly turn your upper body a comfortable distance to one side.",
    "activity-seated-twist-step3": "Ease back to centre, then repeat on the other side.",
    "activity-seated-twist-prompt": "Try a gentle seated twist?",
    "activity-seated-march-title": "Seated knee lifts",
    "activity-seated-march-setup": "Sit on a stable chair without wheels, feet on the floor. Move your knees clear of the desk edge and check the space around your feet.",
    "activity-seated-march-step1": "Sit tall. Hold the sides of the seat lightly if you like.",
    "activity-seated-march-step2": "Keep one knee bent as you lift it just enough for your foot to leave the floor. Keep the other foot down.",
    "activity-seated-march-step3": "Set your foot down slowly, then switch sides.",
    "activity-seated-march-prompt": "Try a few seated knee lifts?",
    "activity-ankle-flex-title": "Seated ankle flex",
    "activity-ankle-flex-setup": "Sit tall on a stable chair without wheels. Move clear of the desk edge and leave room in front of your feet.",
    "activity-ankle-flex-step1": "Hold the sides of the seat lightly. Reach one leg forward until your foot is just off the floor, keeping a slight bend at the knee.",
    "activity-ankle-flex-step2": "Point your toes gently away, then draw them back toward you. Keep the motion comfortable.",
    "activity-ankle-flex-step3": "Lower your foot slowly, then switch sides.",
    "activity-ankle-flex-prompt": "Move your ankles for a moment?",
    "activity-sit-stand-title": "Chair sit-to-stand",
    "activity-sit-stand-setup": "Use a stable chair without wheels that stays put. Clear the space in front of the chair and around your feet.",
    "activity-sit-stand-step1": "Sit near the front of the seat, with your feet flat and about hip-width apart.",
    "activity-sit-stand-step2": "Lean forward a little, look ahead and rise slowly using your legs.",
    "activity-sit-stand-step3": "Once steady, bend at your hips and knees and sit down slowly.",
    "activity-sit-stand-prompt": "Stand up from your chair for a moment?"
  }
};
var workstationGuide = "https://www.ccohs.ca/oshanswers/ergonomics/office/stretching.html";
var neckAndShoulders = `${workstationGuide}#section-4-hdr`;
var sittingExercises = "https://www.nhs.uk/live-well/exercise/sitting-exercises/";
var ACTIVITY_SOURCES = Object.freeze({
  walk: `${workstationGuide}#section-2-hdr`,
  shoulders: neckAndShoulders,
  "chin-tuck": neckAndShoulders,
  "neck-turn": sittingExercises,
  "neck-side": "https://www.cuh.nhs.uk/patient-information/spinal-range-of-movementstretching-exercises/",
  scapular: "https://www.cuh.nhs.uk/patient-information/scapular-stabilisation-exercises/",
  "cross-arm": "https://www.orthoinfo.org/bodypart/shoulder/rotator-cuff-and-shoulder-conditioning-program/",
  "seated-twist": sittingExercises,
  "seated-march": sittingExercises,
  "ankle-flex": sittingExercises,
  "sit-stand": "https://www.nhs.uk/live-well/exercise/strength-exercises/"
});

// state.js
var MINUTE = 6e4;
var RECOVERY_WINDOW = 5 * MINUTE;
var SNOOZE_DURATION = 10 * MINUTE;
var INTERVALS = [30, 45, 60];
var WALK_DURATIONS = [2, 3, 5];
var CLOCK_TIME = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
function isTimestamp(value) {
  return typeof value === "number" && Number.isFinite(value) && Math.abs(value) <= 864e13;
}
function readSequence(value) {
  return Number.isSafeInteger(value) && value >= 0 ? value : 0;
}
function createState() {
  return {
    settings: { enabled: false, days: [1, 2, 3, 4, 5], start: "09:00", end: "18:00", interval: 30 },
    paused: false,
    debugInterval: false,
    lastRandomCard: null,
    activitySequence: 0,
    nextAt: null,
    activity: null,
    notice: null,
    snoozedCard: null,
    lastCompletedAt: null
  };
}
function normalizeSettings(value, defaults) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return defaults;
  return {
    enabled: typeof value.enabled === "boolean" ? value.enabled : defaults.enabled,
    days: Array.isArray(value.days) ? [...new Set(value.days.filter((day) => Number.isInteger(day) && day >= 0 && day <= 6))].sort() : defaults.days,
    start: typeof value.start === "string" && CLOCK_TIME.test(value.start) ? value.start : defaults.start,
    end: typeof value.end === "string" && CLOCK_TIME.test(value.end) ? value.end : defaults.end,
    interval: INTERVALS.includes(value.interval) ? value.interval : defaults.interval
  };
}
function readState(raw) {
  const defaults = createState();
  if (typeof raw !== "string") return defaults;
  let stored;
  try {
    stored = JSON.parse(raw);
  } catch {
    return defaults;
  }
  if (!stored || typeof stored !== "object" || Array.isArray(stored)) return defaults;
  const settings = normalizeSettings(stored.settings, defaults.settings);
  const paused = settings.enabled && stored.paused === true;
  const activity = ACTIVITY_IDS.includes(stored.activity?.card) ? {
    id: readSequence(stored.activity.id),
    card: stored.activity.card,
    walkMinutes: WALK_DURATIONS.includes(stored.activity.walkMinutes) ? stored.activity.walkMinutes : 2,
    walkEndsAt: isTimestamp(stored.activity.walkEndsAt) ? stored.activity.walkEndsAt : null
  } : null;
  const nextAt = settings.enabled && !paused && !activity && isTimestamp(stored.nextAt) ? stored.nextAt : null;
  const notice = nextAt !== null && stored.notice?.id === nextAt && isTimestamp(stored.notice.expiresAt) && stored.notice.expiresAt > nextAt ? {
    id: nextAt,
    expiresAt: stored.notice.expiresAt,
    card: ACTIVITY_IDS.includes(stored.notice.card) ? stored.notice.card : "walk"
  } : null;
  return {
    settings,
    paused,
    debugInterval: stored.debugInterval === true,
    lastRandomCard: ACTIVITY_IDS.includes(stored.lastRandomCard) ? stored.lastRandomCard : null,
    activitySequence: Math.max(readSequence(stored.activitySequence), activity?.id ?? 0),
    nextAt,
    activity,
    notice,
    snoozedCard: nextAt !== null && !notice && ACTIVITY_IDS.includes(stored.snoozedCard) ? stored.snoozedCard : null,
    lastCompletedAt: isTimestamp(stored.lastCompletedAt) ? stored.lastCompletedAt : null
  };
}
function localTimeOn(date, clock) {
  const [hours, minutes] = clock.split(":").map(Number);
  const time = new Date(date);
  return time.setHours(hours, minutes, 0, 0);
}
function workWindow(date, settings) {
  if (!settings.days.includes(date.getDay()) || settings.start >= settings.end) return null;
  const start = localTimeOn(date, settings.start);
  const end = localTimeOn(date, settings.end);
  return start < end ? { start, end } : null;
}
function currentWindow(now, settings) {
  const window2 = workWindow(new Date(now), settings);
  return window2 && window2.start <= now && now < window2.end ? window2 : null;
}
function schedule(state, now) {
  const { settings, debugInterval } = state;
  if (settings.days.length === 0 || settings.start >= settings.end) return null;
  const date = new Date(now);
  date.setHours(12, 0, 0, 0);
  const interval = debugInterval ? MINUTE : settings.interval * MINUTE;
  for (let day = 0; day < 14; day += 1) {
    const window2 = workWindow(date, settings);
    if (window2) {
      const nextAt = Math.max(window2.start, now) + interval;
      if (nextAt < window2.end) return nextAt;
    }
    date.setDate(date.getDate() + 1);
  }
  return null;
}
function withReminder(state, nextAt, notice = null, snoozedCard = null) {
  return state.nextAt === nextAt && state.notice === notice && state.snoozedCard === snoozedCard ? state : { ...state, nextAt, notice, snoozedCard };
}
function restart(state, now) {
  const nextAt = state.settings.enabled && !state.paused && !state.activity ? schedule(state, now) : null;
  return withReminder(state, nextAt);
}
function isCurrentDue(state, now, window2) {
  const { nextAt, notice } = state;
  if (!window2 || nextAt === null || nextAt < window2.start || nextAt > now) return false;
  return notice ? now < notice.expiresAt : now - nextAt <= RECOVERY_WINDOW;
}
function drawCard(state, rng) {
  const candidates = ACTIVITY_IDS.filter((card) => card !== state.lastRandomCard);
  return candidates[Math.floor(rng() * candidates.length)];
}
function reconcileReminder(state, now) {
  if (!state.settings.enabled || state.paused || state.activity) return withReminder(state, null);
  if (state.nextAt === null) return restart(state, now);
  const { nextAt, notice } = state;
  if (isCurrentDue(state, now, currentWindow(now, state.settings))) return state;
  if (nextAt > now && currentWindow(nextAt, state.settings)) return state;
  if (notice && now >= notice.expiresAt) {
    const following = schedule(state, nextAt);
    if (following !== null && following >= now) return withReminder(state, following);
  }
  return restart(state, now);
}
function needsAdvance(state, now, canClaim) {
  return reconcileReminder(state, now) !== state || canClaim && !state.notice && isCurrentDue(state, now, currentWindow(now, state.settings));
}
function advance(state, now, canClaim = false, rng = Math.random) {
  const current = reconcileReminder(state, now);
  if (!canClaim || current.notice) return current;
  const window2 = currentWindow(now, current.settings);
  if (!isCurrentDue(current, now, window2)) return current;
  const drewCard = current.snoozedCard === null;
  const card = drewCard ? drawCard(current, rng) : current.snoozedCard;
  const updated = drewCard ? { ...current, lastRandomCard: card } : current;
  return withReminder(updated, current.nextAt, {
    id: current.nextAt,
    expiresAt: Math.min(now + MINUTE, window2.end),
    card
  });
}
function applyAction(state, action, now, rng = Math.random) {
  if (state.notice && now >= state.notice.expiresAt) state = reconcileReminder(state, now);
  switch (action?.type) {
    case "settings": {
      const settings = normalizeSettings(action.settings, state.settings);
      const previous = state.settings;
      if (settings.enabled === previous.enabled && settings.start === previous.start && settings.end === previous.end && settings.interval === previous.interval && settings.days.join(",") === previous.days.join(",")) return state;
      return restart({ ...state, settings, paused: settings.enabled && state.paused }, now);
    }
    case "debugInterval":
      if (typeof action.enabled !== "boolean" || action.enabled === state.debugInterval) return state;
      return restart({ ...state, debugInterval: action.enabled }, now);
    case "pause":
      return state.settings.enabled && !state.paused ? withReminder({ ...state, paused: true }, null) : state;
    case "resume":
      return state.paused ? restart({ ...state, paused: false }, now) : state;
    case "start": {
      const fromNotice = action.id !== void 0;
      if (state.activity || fromNotice && !matchesDue(state, action, now)) return state;
      const automatic = !fromNotice && !Object.hasOwn(action, "card");
      let card = action.card;
      if (fromNotice) card = state.notice.card;
      else if (automatic) card = drawCard(state, rng);
      if (!ACTIVITY_IDS.includes(card)) return state;
      const updated = automatic ? { ...state, lastRandomCard: card } : state;
      const activitySequence = state.activitySequence + 1;
      const activity = { id: activitySequence, card, walkMinutes: 2, walkEndsAt: null };
      return withReminder({ ...updated, activitySequence, activity }, null);
    }
    case "done":
    case "end":
    case "reset": {
      if (!matchesActivity(state, action) || !state.activity && action.type !== "reset") return state;
      const lastCompletedAt = action.type === "end" ? state.lastCompletedAt : now;
      const updated = state.activity || state.lastCompletedAt !== lastCompletedAt ? { ...state, activity: null, lastCompletedAt } : state;
      return restart(updated, now);
    }
    case "snooze":
    case "skip": {
      const window2 = currentWindow(now, state.settings);
      if (!matchesDue(state, action, now, window2)) return state;
      if (action.type === "skip") return restart(state, now);
      const snoozedAt = now + SNOOZE_DURATION;
      return snoozedAt < window2.end ? withReminder(state, snoozedAt, null, state.notice?.card ?? state.snoozedCard) : withReminder(state, schedule(state, window2.end));
    }
    case "walk":
    case "walk-duration": {
      const { activity } = state;
      if (!matchesActivity(state, action) || activity?.card !== "walk" || activity.walkEndsAt !== null || !WALK_DURATIONS.includes(action.minutes)) return state;
      if (action.type === "walk-duration") {
        return activity.walkMinutes === action.minutes ? state : { ...state, activity: { ...activity, walkMinutes: action.minutes } };
      }
      const walkEndsAt = now + action.minutes * MINUTE;
      return { ...state, activity: { ...activity, walkMinutes: action.minutes, walkEndsAt } };
    }
    default:
      return state;
  }
}
function matchesActivity(state, action) {
  return action.activityId === void 0 || action.activityId === (state.activity?.id ?? null);
}
function matchesDue(state, action, now, window2 = currentWindow(now, state.settings)) {
  if (!state.settings.enabled || state.paused || state.activity || !isCurrentDue(state, now, window2)) return false;
  return action.id === void 0 || state.notice?.id === action.id;
}
function getView(state, now) {
  const current = reconcileReminder(state, now);
  const { settings, paused, nextAt, activity, notice } = current;
  const window2 = currentWindow(now, settings);
  let status = "waiting";
  if (activity) status = "activity";
  else if (!settings.enabled) status = "off";
  else if (paused) status = "paused";
  else if (!window2) status = "outside";
  else if (isCurrentDue(current, now, window2)) status = "due";
  return {
    status,
    nextAt,
    settings,
    activity,
    notice: status === "due" ? notice : null,
    debugInterval: current.debugInterval
  };
}

// browser-state.js
var STORAGE_KEY = "dsh-side-exercise.state.v1";
var LOCK_NAME = "dsh-side-exercise.state";
function createBrowserState(browser, mounted, rng = Math.random) {
  const { document } = browser;
  const listeners = /* @__PURE__ */ new Set();
  const lifecycle = new AbortController();
  let locks;
  try {
    locks = browser.navigator.locks;
  } catch {
  }
  let mode = typeof locks?.request === "function" ? "ready" : "noLocks";
  let state = createState();
  let snapshot;
  let ownedNoticeId;
  let overlayCount = 0;
  let pageActive = true;
  let ticking = false;
  function degrade(reason, error) {
    mode = reason;
    ownedNoticeId = void 0;
    console.warn(`[dsh-side-exercise] ${reason}`, error);
  }
  function readShared() {
    if (mode === "memoryOnly") return state;
    try {
      return readState(browser.localStorage.getItem(STORAGE_KEY));
    } catch (error) {
      degrade("memoryOnly", error);
      return state;
    }
  }
  function publish(next, now) {
    state = next;
    const session = mounted.getSnapshot();
    const view = getView(state, now);
    const notice = view.notice;
    if (!isForeground() || session == null || notice?.id !== ownedNoticeId) ownedNoticeId = void 0;
    const showNotice = mode === "ready" && ownedNoticeId !== void 0;
    snapshot = { mode, now, session, view, showNotice };
    for (const listener of listeners) listener();
  }
  function isForeground() {
    return pageActive && document.visibilityState === "visible" && document.hasFocus();
  }
  function canClaim() {
    return overlayCount > 0 && isForeground() && mounted.getSnapshot() != null;
  }
  function transition(action, guard) {
    if (lifecycle.signal.aborted) return false;
    const previous = readShared();
    const now = Date.now();
    const eligible = action == null && mode === "ready" && canClaim();
    if (guard && (mode !== "ready" || !isForeground() || guard.session !== mounted.getSnapshot() || ownedNoticeId !== guard.id || previous.notice?.id !== guard.id || previous.notice.expiresAt <= now)) {
      publish(previous, now);
      return false;
    }
    const next = action == null ? mode === "ready" ? advance(previous, now, eligible, rng) : previous : applyAction(previous, action, now, rng);
    if (next === previous) {
      publish(previous, now);
      return false;
    }
    if (mode !== "memoryOnly") {
      try {
        browser.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch (error) {
        degrade("memoryOnly", error);
        if (action == null || guard) {
          publish(previous, now);
          return false;
        }
      }
    }
    if (eligible && next.notice != null && next.notice.id !== previous.notice?.id) {
      ownedNoticeId = next.notice.id;
    }
    publish(next, now);
    return true;
  }
  async function run(action, guard) {
    if (lifecycle.signal.aborted) return false;
    if (mode !== "ready") return transition(action, guard);
    let entered = false;
    try {
      return await locks.request(LOCK_NAME, { mode: "exclusive", signal: lifecycle.signal }, () => {
        entered = true;
        const changed = transition(action, guard);
        if (changed && guard?.onCommit) {
          try {
            guard.onCommit();
          } catch (error) {
            console.error("[dsh-side-exercise] Could not open the current sidebar tab", error);
          }
        }
        return changed;
      });
    } catch (error) {
      if (lifecycle.signal.aborted) return false;
      if (entered) {
        console.error("[dsh-side-exercise] Could not update the activity state", error);
        return false;
      }
      degrade("lockFailed", error);
      return transition(action, guard);
    }
  }
  function tick() {
    if (ticking || lifecycle.signal.aborted) return;
    const now = Date.now();
    if (!pageActive || mode !== "ready" || !needsAdvance(state, now, canClaim())) {
      publish(state, now);
      return;
    }
    ticking = true;
    void run().finally(() => {
      ticking = false;
    });
  }
  function onStorage(event) {
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    publish(readShared(), Date.now());
    tick();
  }
  function onPageHide() {
    pageActive = false;
    publish(state, Date.now());
  }
  function refresh() {
    publish(readShared(), Date.now());
    tick();
  }
  function onPageShow() {
    pageActive = true;
    refresh();
  }
  function onBlur() {
    publish(state, Date.now());
  }
  function onSessionChange() {
    publish(state, Date.now());
    tick();
  }
  publish(readShared(), Date.now());
  const unsubscribeSession = mounted.subscribe(onSessionChange);
  const { signal } = lifecycle;
  browser.addEventListener("storage", onStorage, { signal });
  browser.addEventListener("focus", refresh, { signal });
  browser.addEventListener("blur", onBlur, { signal });
  browser.addEventListener("pageshow", onPageShow, { signal });
  browser.addEventListener("pagehide", onPageHide, { signal });
  document.addEventListener("visibilitychange", refresh, { signal });
  const timer = browser.setInterval(tick, 1e3);
  return {
    getSnapshot: () => snapshot,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    mountOverlay() {
      overlayCount++;
      tick();
      return () => {
        overlayCount--;
      };
    },
    dispatch(action) {
      return run(action);
    },
    respond(action, id, session, onCommit) {
      return run(action, { id, session, onCommit });
    },
    status() {
      return {
        coordination: mode,
        secureContext: browser.isSecureContext,
        foreground: isForeground(),
        hasSession: mounted.getSnapshot() != null,
        minuteInterval: snapshot.view.debugInterval === true
      };
    },
    dispose() {
      lifecycle.abort();
      browser.clearInterval(timer);
      unsubscribeSession();
      listeners.clear();
    }
  };
}

// cover-art.js
var import_react = require("react");

// cover-art.css
var cover_art_default = ":where(svg.dsh-exercise-artwork) {\n  display: block;\n  width: 100%;\n  height: 100%;\n  overflow: hidden;\n  pointer-events: none;\n}\n\n@media (prefers-reduced-motion: no-preference) {\n  .dsh-exercise-artwork .dsh-exercise-cover-sweep {\n    stroke-dasharray: 100 100;\n    animation: dsh-exercise-cover-reveal 760ms cubic-bezier(.22, .66, .28, 1) both;\n  }\n}\n\n@keyframes dsh-exercise-cover-reveal {\n  from { stroke-dashoffset: 78; }\n  to { stroke-dashoffset: 0; }\n}\n";

// cover-art.js
var ink = "#0a211b";
var pine = "#102c25";
var grove = "#153b30";
var jade = "#296050";
var fern = "#6ba382";
var mint = "#abceb2";
var citron = "#ddfa62";
var chalk = "#edf4d8";
function shape(d, fill) {
  return (0, import_react.createElement)("path", { d, fill });
}
function line(d, stroke, strokeWidth, attrs) {
  return (0, import_react.createElement)("path", { d, fill: "none", stroke, strokeWidth, strokeLinecap: "round", strokeLinejoin: "round", ...attrs });
}
function head(x, y, angle = 0) {
  return (0, import_react.createElement)(
    "g",
    { transform: `translate(${x} ${y}) rotate(${angle})` },
    shape("M-11 11C-19 4-17-10-10-15-2-23 13-18 15-6l4 7-5 2-1 7c-1 4-6 6-12 4l-2 7-11-3Z", mint),
    shape("M-12 10C-23 3-20-12-10-17 1-23 12-18 15-11c-5-1-9 1-13 5-3-3-8-2-9 2-1 2 .5 5 2 6l-5 6Z", ink),
    line("M-16-10c5-7 14-9 21-6", fern, 1.7)
  );
}
function heroBackdrop() {
  return (0, import_react.createElement)(
    "g",
    null,
    shape("M130 83 274 0h206v265l-123-10Z", grove),
    shape("M205 63 313 0h70L244 80Z", "#1c4939"),
    shape("M190 186 335 92l145 18v190H297Z", "#12342a"),
    line("M-36 225 246 60c77-45 145-29 161 15 15 42-24 77-77 101L95 308", "#23523f", 56),
    line("M-36 224 245 59c76-45 146-30 162 15 15 41-24 77-77 101L95 308", "#57836a", 1.2),
    line("M-41 241 254 70c66-38 124-28 136 9 11 32-21 60-67 82L73 308", "#45745d", 1.2),
    line("M-46 205 234 42c86-50 169-31 188 22 19 56-29 97-83 122L129 308", "#45745d", 1.2),
    line("M131 155 253 84c64-36 117-30 127 1", "#99ba7f", 2),
    line("M139 150 253 84c56-32 103-31 121-7", citron, 3, { className: "dsh-exercise-cover-sweep", pathLength: 100 }),
    line("M437 42 492 10M446 52l43-25M433 183l51-29", "#37654f", 2),
    line("M185 96l22-13m-5 24 21-12m-10 22 23-13m160 106 22-13m-17 21 23-13", "#6f9477", 2),
    shape("M448 70l7-14 2 11 11 3-13 4-5 13-3-12-10-3Z", citron),
    shape("M247 128l3-8 3 6 7 2-8 2-3 7-2-7-6-2Z", fern),
    shape("M0 209 147 124 85 210 0 259Z", "#14342a"),
    shape("M0 241 101 216 193 261 344 250 480 259v41H0Z", "#0d271f")
  );
}
function heroFigure() {
  return (0, import_react.createElement)(
    "g",
    { transform: "translate(251 35) scale(.97)" },
    (0, import_react.createElement)("ellipse", { cx: 91, cy: 201, rx: 82, ry: 6, fill: ink, opacity: 0.4 }),
    line("M98 74 120 79 150 53", fern, 16),
    line("M151 53l6-6", mint, 12),
    line("M85 113 60 144 15 147", fern, 19),
    shape("M18 138 9 138 1 153c-3 7 4 10 9 5l14-12Z", chalk),
    line("M1 154c1 4 5 6 9 4l13-11", jade, 2),
    shape("M86 103c14-2 28 8 41 20l17 15c5 4 6 10 2 16l-28 35-18-12 22-32-41-15c-9-7-8-21 5-27Z", "#37715a"),
    shape("M114 179 124 186l-2 8 15 6c5 2 4 8-2 8l-30-4c-4-.6-6-4-4-8l4-12Z", chalk),
    line("M103 201c8 4 21 4 34 5", jade, 2),
    shape("M83 107c10-5 17-1 27 5l17 12-10 16-18-8-13 8-21-14Z", ink),
    shape("M93 52c7-4 17-2 22 3l6 8-14 25-8 26-35 9c-5-10-4-18 0-26l12-29c4-8 10-13 17-16Z", citron),
    shape("M84 60C74 72 67 97 64 112l19 4 9-25 16-28-8-10Z", "#bfd74d"),
    line("M65 115c11 0 21-2 33-7", "#9dbd42", 2),
    line("M88 67 74 82 49 75", mint, 14),
    shape("M84 58c6-3 12 0 14 5l-8 16-19-8c3-7 7-11 13-13Z", citron),
    line("M49 75l-7-2", chalk, 10),
    head(115, 39, 27),
    line("M105 59 113 66", ink, 1.6)
  );
}
function activityBackdrop() {
  return (0, import_react.createElement)(
    "g",
    null,
    shape("M0 0h480v39L0 237Z", grove),
    shape("M110 300 480 164v136Z", "#12382c"),
    line("M-26 221 192 73c45-30 98-34 130-17 45 24 42 62-10 96L75 309", "#1f4a3b", 30),
    line("M-26 221 192 73c45-30 98-34 130-17 45 24 42 62-10 96L75 309", "#527760", 1.3),
    line("M-31 237 201 83c39-26 84-31 113-16 36 19 31 49-12 78L57 308", "#3e6651", 1.3),
    line("M139 128 207 83c30-20 60-24 84-21", "#92aa71", 1.5),
    line("M149 155l23-15m-10 26 23-15m104 55 33-22m-21 29 33-22", "#648d70", 2),
    shape("M311 88l4-10 3 8 9 3-10 3-3 10-3-9-8-3Z", citron),
    (0, import_react.createElement)("ellipse", { cx: 241, cy: 241, rx: 71, ry: 6, fill: ink, opacity: 0.55 })
  );
}
function walkFigure() {
  return (0, import_react.createElement)(
    "g",
    { transform: "translate(179 51)" },
    line("M71 58 87 79l21-13", fern, 12),
    line("M66 113 48 146l-27 29", fern, 16),
    shape("M20 168 28 174l-7 15c-2 5-11 3-10-2l3-10Z", mint),
    line("M71 114 85 149l29 30", mint, 18),
    shape("M102 169 114 168l7 11 10 4c5 2 2 8-3 8h-22l-7-9Z", chalk),
    shape("M53 100 80 101l4 26-23 4-15-9Z", ink),
    shape("M59 46c6-4 15-4 22 1l8 11-8 22-2 25-29 3c-4-4-6-8-4-15l5-30c1-7 3-13 8-17Z", citron),
    line("M62 58 43 78 29 85", mint, 12),
    shape("M61 47c6 0 10 5 9 10l-9 13-16-8 7-10Z", citron),
    line("M29 85l-4 3", chalk, 8),
    head(76, 29, 10)
  );
}
function upperFigure() {
  return (0, import_react.createElement)(
    "g",
    { transform: "translate(155 53)" },
    shape("M65 51c13-9 34-9 46-1l19 13-8 28-14-3 3 58H62l3-58-19 5-9-23Z", citron),
    shape("M65 106c10 7 29 12 46 6l1 31H61Z", "#bfd74d"),
    shape("M62 142h50l8 40H51Z", ink),
    line("M115 65 126 86l-43 24", fern, 15),
    line("M54 71 64 90l57-20", mint, 16),
    line("M119 70l9-1M83 110l-8 2", chalk, 10),
    shape("M47 63 60 55l12 15-16 15-12-12Z", citron),
    head(89, 29, -9),
    line("M20 78c1 19 10 29 20 33m-9 1 9-1-2-8m104-51c11 6 17 15 17 24m-5-6 5 6 6-6", fern, 2)
  );
}
function seatedFigure() {
  return (0, import_react.createElement)(
    "g",
    { transform: "translate(160 54)" },
    line("M33 77l11 54h53m-48 0-8 56m45-56 9 56", fern, 6),
    line("M33 77h17m-3 54h55", mint, 6),
    line("M79 119 99 139l14 42", fern, 15),
    line("M113 181h14", mint, 9),
    line("M76 120 110 108l25 41", mint, 17),
    shape("M133 140l10 5 4 9 12 4c3 2 2 6-2 6h-17c-3 0-5-2-6-4l-8-12Z", chalk),
    shape("M62 105c12 1 22 0 33-4l14-1 7 16-31 14c-11 4-28 2-31-7Z", ink),
    shape("M68 46c14-3 25 5 26 17 1 9-5 23-6 31l-1 20-33-1 2-42c1-13 3-21 12-25Z", citron),
    line("M73 61 78 81 95 89", mint, 14),
    line("M95 89l8 1", chalk, 9),
    head(82, 31, 7),
    line("M126 106V82m-6 6 6-6 6 6", fern, 2)
  );
}
function standingFigure() {
  return (0, import_react.createElement)(
    "g",
    { transform: "translate(171 46)" },
    line("M83 62 102 80l18-4", fern, 13),
    line("M76 120 71 155l-8 31", fern, 16),
    line("M63 186l-14 6", mint, 10),
    line("M83 120 91 155l-2 29", mint, 17),
    shape("M81 178l13 1 6 8 12 1c6 1 6 7 0 8l-26 1c-4 0-7-3-6-7Z", chalk),
    shape("M63 102 92 101l10 25-9 14-35-7Z", ink),
    shape("M67 48c8-4 16-4 23 2l7 14-4 17 2 28H61l-2-35c0-12 2-21 8-26Z", citron),
    line("M69 62 49 84l-18-10", mint, 13),
    line("M31 74l-6-4m94 6 7-2", chalk, 8),
    shape("M67 50c5 1 9 5 8 10l-9 16-15-9 8-12Z", citron),
    head(78, 31),
    line("M35 164v-22m-6 6 6-6 6 6", fern, 2)
  );
}
var figures = /* @__PURE__ */ new Map([
  ["walk", walkFigure],
  ["upper", upperFigure],
  ["seated", seatedFigure],
  ["standing", standingFigure]
]);
function CoverArtwork({ variant = "hero", className } = {}) {
  const figure = figures.get(variant);
  return (0, import_react.createElement)(
    "svg",
    {
      className: className ? `dsh-exercise-artwork ${className}` : "dsh-exercise-artwork",
      viewBox: "0 0 480 300",
      preserveAspectRatio: figure ? "xMidYMid slice" : "xMaxYMid slice",
      "aria-hidden": true,
      focusable: false
    },
    (0, import_react.createElement)("rect", { width: 480, height: 300, fill: pine }),
    figure ? activityBackdrop() : heroBackdrop(),
    figure ? figure() : heroFigure()
  );
}

// panel.js
var import_react3 = require("react");

// activity-demo.js
var import_react2 = require("react");

// activity-demo.css
var activity_demo_default = ".dsh-exercise-pose-demo {\n  --exercise-pose-ink: var(--dsw-alias-label-primary, CanvasText);\n  --exercise-pose-accent: var(--dsw-alias-state-business-primary, Highlight);\n  --exercise-pose-surface: var(--dsw-alias-illustration-surface, Canvas);\n  display: grid;\n  gap: 8px;\n  min-width: 0;\n}\n\n.dsh-exercise-pose-stage {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 4px;\n  padding: 4px;\n  border-radius: 8px;\n  background: var(--dsw-alias-illustration-background, Canvas);\n}\n\n.dsh-exercise-pose-frame {\n  display: grid;\n  place-items: center;\n  min-width: 0;\n  border: 1px solid transparent;\n  border-radius: 5px;\n}\n\n.dsh-exercise-pose-frame[data-current='true'] {\n  border-color: var(--exercise-pose-accent);\n  background: var(--exercise-pose-surface);\n}\n\n.dsh-exercise-pose-frame svg {\n  display: block;\n  width: min(100%, 86px);\n  height: auto;\n  fill: none;\n  stroke: var(--exercise-pose-ink);\n  stroke-width: 1.6;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n}\n\n.dsh-exercise-pose-body {\n  fill: var(--exercise-pose-surface);\n}\n\n.dsh-exercise-pose-face {\n  stroke-width: 1.8;\n}\n\n.dsh-exercise-pose-limb,\n.dsh-exercise-pose-active {\n  stroke-width: 3.6;\n}\n\n.dsh-exercise-pose-active,\n.dsh-exercise-pose-joint,\n.dsh-exercise-pose-arrow {\n  stroke: var(--exercise-pose-accent);\n}\n\n.dsh-exercise-pose-joint,\n.dsh-exercise-pose-arrow {\n  stroke-width: 2;\n}\n\n.dsh-exercise-pose-rear-limb {\n  stroke-width: 2.5;\n}\n\n.dsh-exercise-pose-support,\n.dsh-exercise-pose-rear-limb,\n.dsh-exercise-pose-guide,\n.dsh-exercise-pose-reference {\n  stroke: var(--dsw-alias-label-secondary, GrayText);\n}\n\n.dsh-exercise-pose-guide,\n.dsh-exercise-pose-reference {\n  stroke-width: 1;\n}\n\n.dsh-exercise-pose-reference {\n  stroke-dasharray: 2 3;\n}\n\n.dsh-exercise-pose-symbol {\n  display: inline-block;\n  width: 0;\n  height: 0;\n  margin-inline-end: 6px;\n  border-inline-start: 7px solid currentColor;\n  border-block: 4px solid transparent;\n}\n\n.dsh-exercise-pose-symbol[data-playing='true'] {\n  width: 7px;\n  height: 7px;\n  border: 0;\n  background: currentColor;\n}";

// activity-demo.js
var durationMs = 12e3;
var forward = [0, 1, 2];
var bothSides = [0, 1, 0, 2, 0];
var returnToStart = [0, 1, 2, 1, 0];
function path(d, kind = "line") {
  return (0, import_react2.createElement)("path", { d, className: `dsh-exercise-pose-${kind}` });
}
function head2(cx, cy) {
  return (0, import_react2.createElement)("ellipse", { cx, cy, rx: 9, ry: 11, className: "dsh-exercise-pose-body" });
}
function eyes(x, y) {
  return path(`M${x} ${y}h.6m5.4 0h.6`, "face");
}
function floor() {
  return path("M9 96h70", "guide");
}
function sideChair() {
  return path("M21 56l4 20h23m-22 0-2 20m19-20 4 20", "support");
}
function frontChair() {
  return path("M27 55v21m34-21v21M23 76h42m-37 0-3 20m35-20 3 20", "support");
}
function upperBody() {
  return (0, import_react2.createElement)(
    "g",
    null,
    path("M39 40c-8 0-14 4-17 11l7 3 2 27h26l2-27 7-3c-3-7-9-11-17-11Z", "body"),
    path("M22 51l-4 30m48-30 4 30", "limb")
  );
}
function profileFace(x, y) {
  return (0, import_react2.createElement)(
    "g",
    { transform: `translate(${x} ${y})` },
    path("M-4 10c-5-2-7-8-5-14 1-5 6-8 11-7 5 0 8 4 9 9l4 5h-4l-1 4c-1 4-4 5-8 4Z", "body"),
    path("M6-1h.8", "face")
  );
}
function chinTuck(frame) {
  const x = frame === 1 ? 41 : 48;
  return [
    path("M47 42V22m17 13h10", "reference"),
    path("M39 48 37 65l2 21h16l1-26c0-7-2-10-6-12Z", "body"),
    path(`M42 49 42 44 41 41M49 49 49 44 ${x + 2} 41`),
    profileFace(x, 32),
    path("M49 59 48 72 50 83", "limb"),
    frame === 1 && path("M32 31H19m5-5-5 5 5 5", "arrow"),
    frame === 2 && path("M17 31h13m-5-5 5 5-5 5", "arrow")
  ];
}
function neckTurn(frame) {
  const direction = [0, -1, 1][frame];
  const faceX = 44 + direction * 4;
  return [
    upperBody(),
    path("M40 33v7m8-7v7"),
    (0, import_react2.createElement)("g", { transform: `translate(${direction * 2} 0)` }, head2(44, 24)),
    eyes(faceX - 3, 22),
    path(`M${faceX} 24l${direction * 2} 4h${direction ? -direction * 2 : 1}`, "face"),
    direction !== 0 && (0, import_react2.createElement)(
      "g",
      { transform: `translate(44 0) scale(${-direction} 1)` },
      path("M-12 18q-8 0-13 6m1-6-1 6 6-1", "arrow")
    )
  ];
}
function neckSide(frame) {
  const direction = [0, -1, 1][frame];
  return [
    upperBody(),
    path("M30 44h28", "reference"),
    (0, import_react2.createElement)(
      "g",
      { transform: `rotate(${direction * 20} 44 40)` },
      path("M40 33v7m8-7v7"),
      head2(44, 24),
      eyes(41, 22),
      path("M42 29h4", "face")
    ),
    direction !== 0 && (0, import_react2.createElement)(
      "g",
      { transform: `translate(44 0) scale(${direction} 1)` },
      path("M13 18q7 3 10 12m-6-3 6 3 2-6", "arrow")
    )
  ];
}
function scapular(frame) {
  const squeeze = frame === 1;
  const blade = squeeze ? "M7 52 4 60l3 4" : "M13 52 9 60l4 4";
  return [
    upperBody(),
    path("M40 33v7m8-7v7"),
    head2(44, 24),
    path("M44 45v28", "reference"),
    (0, import_react2.createElement)("g", { transform: "translate(44 0)" }, path(blade, "joint")),
    (0, import_react2.createElement)("g", { transform: "translate(44 0) scale(-1 1)" }, path(blade, "joint")),
    squeeze && path("M23 48h13m-4-4 4 4-4 4m29-4H52m4-4-4 4 4 4", "arrow"),
    frame === 2 && path("M36 48H23m4-4-4 4 4 4m25-4h13m-4-4 4 4-4 4", "arrow")
  ];
}
function crossArm(frame) {
  return [
    path("M39 40c-7 0-14 4-16 10l6 3 2 28h26l2-28 6-3c-2-6-9-10-16-10Z", "body"),
    path("M40 33v7m8-7v7"),
    head2(44, 24),
    eyes(41, 22),
    frame === 0 ? path("M23 50l-3 15-2 16m47-31 3 15 2 16", "limb") : (0, import_react2.createElement)(
      "g",
      { transform: frame === 2 ? "translate(88 0) scale(-1 1)" : void 0 },
      path("M23 51 45 53 66 54", "active"),
      path("M65 51 62 71 39 56", "limb"),
      (0, import_react2.createElement)("circle", { cx: 39, cy: 54, r: 2, className: "dsh-exercise-pose-body" })
    )
  ];
}
function seatedTwist(frame) {
  const direction = [0, -1, 1][frame];
  const turn = direction * 4;
  const chest = `translate(${turn} 0) scale(${direction === 0 ? 1 : 0.86} 1)`;
  return [
    floor(),
    frontChair(),
    path("M35 73 31 80l-2 14h-6m30-21 4 7 2 14h6", "limb"),
    path("M34 69h20l2 9H32Z", "body"),
    (0, import_react2.createElement)(
      "g",
      { transform: `translate(44 0) ${chest} translate(-44 0)` },
      path("M40 36v5m8-5v5"),
      head2(44, 27),
      eyes(41 + turn, 25),
      path("M40 41c-8 0-14 5-15 12l5 12 5 5h18l5-5 5-12c-1-7-7-12-15-12Z", "body"),
      path("M28 51 34 59 53 47m7 4-6 8-18-11", "active")
    ),
    direction !== 0 && (0, import_react2.createElement)(
      "g",
      { transform: `translate(44 0) scale(${direction} 1)` },
      path("M9 66c10-1 16-5 20-11m-6 1 6-1-1 6", "arrow")
    )
  ];
}
function sideSeatUpperBody() {
  return [
    path("M43 43 41 48m8-5v5"),
    profileFace(44, 33),
    path("M42 47c-6 1-7 6-7 13v12l15 4 1-14c2-8-1-15-9-15Z", "body"),
    path("M43 53 42 65 35 73", "limb")
  ];
}
function seatedMarch(frame) {
  return [
    floor(),
    sideChair(),
    path(frame === 2 ? "M45 73 59 67 63 86l6 1" : "M45 73 62 75 64 95h8", frame === 2 ? "active" : "rear-limb"),
    path(frame === 1 ? "M43 74 61 66 64 87l7 1" : "M43 74 57 78 55 94h9", frame === 1 ? "active" : "limb"),
    ...sideSeatUpperBody(),
    frame !== 0 && path("M74 68V54m-5 5 5-5 5 5", "arrow")
  ];
}
function ankleFlex(frame) {
  const foot = ["M73 86l4-4 4 1", "M73 86l9 5", "M73 86l-2-10 3-3"][frame];
  return [
    floor(),
    sideChair(),
    path("M45 73 57 76 54 95h7", "rear-limb"),
    path("M43 74 60 76 73 86", "limb"),
    path(foot, frame === 0 ? "limb" : "active"),
    ...sideSeatUpperBody(),
    frame === 1 && path("M78 77q5 2 6 8m-5-2 5 2 2-5", "arrow"),
    frame === 2 && path("M82 84q3-6-1-11m-1 5 1-5 5 2", "arrow")
  ];
}
function sitStand(frame) {
  const hips = [[41, 74], [44, 66], [55, 59]][frame];
  const shoulder = [[42, 49], [56, 44], [54, 34]][frame];
  const knee = [[59, 78], [60, 77], [55, 76]][frame];
  return [
    floor(),
    sideChair(),
    path(`M${hips} ${knee} 55 94h10`, "limb"),
    path(`M${hips} ${shoulder}`, "active"),
    path(`M${shoulder} ${shoulder[0] + 4} ${shoulder[1] + 12} ${shoulder[0] + 11 - frame * 3} ${shoulder[1] + 23}`, "limb"),
    profileFace(shoulder[0] + 2, shoulder[1] - 15),
    frame === 1 && path("M74 58q6-8 6-17m-4 5 4-5 4 5m-15 7 5 5 6-1", "arrow")
  ];
}
var demos = /* @__PURE__ */ new Map([
  ["chin-tuck", [chinTuck, forward]],
  ["neck-turn", [neckTurn, bothSides]],
  ["neck-side", [neckSide, bothSides]],
  ["scapular", [scapular, forward]],
  ["cross-arm", [crossArm, bothSides]],
  ["seated-twist", [seatedTwist, bothSides]],
  ["seated-march", [seatedMarch, bothSides]],
  ["ankle-flex", [ankleFlex, forward]],
  ["sit-stand", [sitStand, returnToStart]]
]);
function DemoPlayback({ draw, sequence, t }) {
  const [playback, setPlayback] = (0, import_react2.useState)(null);
  const playing = Number.isInteger(playback);
  const replay = playback === "ended";
  (0, import_react2.useEffect)(() => {
    if (!playing) return;
    const frameMs = durationMs / sequence.length;
    const timers = sequence.slice(1).map((frame, index) => setTimeout(() => setPlayback(frame), frameMs * (index + 1)));
    timers.push(setTimeout(() => setPlayback("ended"), durationMs));
    return () => timers.forEach((timer) => clearTimeout(timer));
  }, [playing, sequence]);
  return (0, import_react2.createElement)(
    "div",
    { className: "dsh-exercise-pose-demo" },
    (0, import_react2.createElement)("style", null, activity_demo_default),
    (0, import_react2.createElement)(
      "div",
      { className: "dsh-exercise-pose-stage", "aria-hidden": true },
      [0, 1, 2].map((frame) => (0, import_react2.createElement)("div", {
        key: frame,
        className: "dsh-exercise-pose-frame",
        "data-current": playback === frame
      }, (0, import_react2.createElement)("svg", { viewBox: "0 6 88 98", focusable: "false" }, ...draw(frame))))
    ),
    (0, import_react2.createElement)(
      "div",
      { className: "dsh-exercise-demo-control" },
      (0, import_react2.createElement)(
        "button",
        {
          type: "button",
          className: "dsh-exercise-button",
          onClick: () => setPlayback(playing ? "ended" : 0)
        },
        (0, import_react2.createElement)("span", { className: "dsh-exercise-pose-symbol", "data-playing": playing, "aria-hidden": true }),
        t(playing ? "demoStop" : replay ? "demoReplay" : "demoPlay")
      ),
      (0, import_react2.createElement)("span", { className: "dsh-exercise-hint" }, t("demoDetails"))
    )
  );
}
function ActivityDemo({ card, t }) {
  const id = typeof card === "string" ? card : card?.id;
  const demo = demos.get(id);
  if (!demo) return null;
  const [draw, sequence] = demo;
  return (0, import_react2.createElement)(DemoPlayback, { key: id, draw, sequence, t });
}

// panel.js
var weekdays = [1, 2, 3, 4, 5, 6, 0];
var reminderIntervals = [30, 45, 60];
var walkDurations = [2, 3, 5];
var demoDuration = 12e3;
var panelMessages = {
  zh: {
    nextIn: "\u8DDD\u4E0B\u6B21\u63D0\u9192",
    nextAt: "\u4E0B\u6B21\u63D0\u9192 \xB7 {day} {time}",
    remainingMinutes: "{minutes} \u5206\u949F",
    remainingHours: "{hours} \u5C0F\u65F6 {minutes} \u5206\u949F",
    statusOff: "\u63D0\u9192\u5DF2\u5173\u95ED",
    statusPaused: "\u6682\u505C\u4E2D",
    statusOutside: "\u5DE5\u4F5C\u65F6\u6BB5\u5916",
    statusWaiting: "\u6682\u672A\u5B89\u6392\u4E0B\u6B21\u63D0\u9192",
    noReminderPlan: "\u8BF7\u68C0\u67E5\u9002\u7528\u661F\u671F\u548C\u5DE5\u4F5C\u65F6\u6BB5\u3002\u5DE5\u4F5C\u65F6\u6BB5\u9700\u957F\u4E8E\u63D0\u9192\u95F4\u9694\u3002",
    shortPeriod: "\u5DE5\u4F5C\u65F6\u6BB5\u9700\u8981\u957F\u4E8E\u63D0\u9192\u95F4\u9694\u3002",
    statusDue: "\u63D0\u9192\u5DF2\u5230\u70B9",
    start: "\u73B0\u5728\u6D3B\u52A8",
    reset: "\u521A\u6D3B\u52A8\u8FC7",
    resetFeedback: "\u5DF2\u8BB0\u5F55\u672C\u6B21\u6D3B\u52A8",
    settings: "\u63D0\u9192\u8BBE\u7F6E",
    pause: "\u6682\u505C\u63D0\u9192",
    resume: "\u6062\u590D\u63D0\u9192",
    enabled: "\u5F00\u542F\u63D0\u9192",
    days: "\u9002\u7528\u661F\u671F",
    weekday0: "\u5468\u65E5",
    weekday1: "\u5468\u4E00",
    weekday2: "\u5468\u4E8C",
    weekday3: "\u5468\u4E09",
    weekday4: "\u5468\u56DB",
    weekday5: "\u5468\u4E94",
    weekday6: "\u5468\u516D",
    workPeriod: "\u5DE5\u4F5C\u65F6\u6BB5",
    workStart: "\u5F00\u59CB\u65F6\u95F4",
    workEnd: "\u7ED3\u675F\u65F6\u95F4",
    interval: "\u63D0\u9192\u95F4\u9694",
    testInterval: "\u5F53\u524D\u4E3A\u5F00\u53D1\u8C03\u8BD5\u95F4\u9694 \xB7 1 \u5206\u949F",
    invalidTimes: "\u8BF7\u9009\u62E9\u65E9\u4E8E\u7ED3\u675F\u65F6\u95F4\u7684\u5F00\u59CB\u65F6\u95F4\u3002",
    missingDays: "\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u9002\u7528\u661F\u671F\u3002",
    save: "\u4FDD\u5B58\u8BBE\u7F6E",
    cancel: "\u53D6\u6D88",
    heroTitle: "\u52A8\u4E00\u52A8\uFF0C\u6B47\u4E00\u6B47",
    heroDescription: "\u968F\u673A\u5F00\u542F\u4E00\u9879\u5DE5\u4F4D\u6D3B\u52A8\u3002",
    activityLibrary: "\u5168\u90E8\u6D3B\u52A8",
    libraryDescription: "\u6309\u52A8\u4F5C\u7C7B\u578B\u6D4F\u89C8\uFF0C\u9009\u4E00\u9879\u76F4\u63A5\u5F00\u59CB\u3002",
    backHome: "\u8FD4\u56DE\u6D3B\u52A8\u9996\u9875",
    categoryWalk: "\u77ED\u8D70",
    categoryUpper: "\u80A9\u9888\u4E0E\u4E0A\u80A2",
    categorySeated: "\u5750\u59FF\u6D3B\u52A8",
    categoryStanding: "\u8D77\u8EAB\u6D3B\u52A8",
    startFromLibrary: "\u5F00\u59CB",
    activitySteps: "\u52A8\u4F5C\u6B65\u9AA4",
    walkProgress: "\u8BA1\u65F6\u8FDB\u5EA6",
    walkDurationRange: "2\u20135 \u5206\u949F",
    activitySafety: "\u6309\u81EA\u5DF1\u8212\u670D\u7684\u5E45\u5EA6\u6D3B\u52A8\u3002\u75BC\u75DB\u6216\u660E\u663E\u4E0D\u9002\u65F6\u505C\u6B62\u3002",
    walkDuration: "\u77ED\u8D70\u65F6\u957F",
    walkTimer: "\u77ED\u8D70\u5012\u8BA1\u65F6",
    walkStart: "\u5F00\u59CB\u8BA1\u65F6",
    walkExpired: "\u65F6\u95F4\u5230",
    shoulderUp: "\u4E0A\u63D0",
    shoulderBack: "\u5411\u540E",
    shoulderDown: "\u653E\u677E\u843D\u4E0B",
    demoPlay: "\u64AD\u653E\u793A\u8303",
    demoStop: "\u505C\u6B62\u793A\u8303",
    demoReplay: "\u91CD\u64AD\u793A\u8303",
    demoDetails: "\u9759\u97F3 \xB7 12 \u79D2",
    done: "\u5B8C\u6210",
    end: "\u7ED3\u675F",
    snooze: "10 \u5206\u949F\u540E",
    snoozeNextPeriod: "\u5F53\u524D\u5DE5\u4F5C\u65F6\u6BB5\u5C06\u5728 10 \u5206\u949F\u5185\u7ED3\u675F\u3002\u4E0B\u4E2A\u5DE5\u4F5C\u65F6\u6BB5\u4F1A\u91CD\u65B0\u8BA1\u65F6\u3002",
    skip: "\u8DF3\u8FC7"
  },
  en: {
    nextIn: "Until the next reminder",
    nextAt: "Next reminder \xB7 {day} {time}",
    remainingMinutes: "{minutes} min",
    remainingHours: "{hours} hr {minutes} min",
    statusOff: "Reminders are off",
    statusPaused: "Reminders paused",
    statusOutside: "Outside work hours",
    statusWaiting: "No reminder scheduled yet",
    noReminderPlan: "Check your workdays and hours. Work hours must be longer than the reminder interval.",
    shortPeriod: "Work hours must be longer than the reminder interval.",
    statusDue: "Reminder due",
    start: "Take a break now",
    reset: "I just moved",
    resetFeedback: "Activity recorded",
    settings: "Reminder settings",
    pause: "Pause reminders",
    resume: "Resume reminders",
    enabled: "Enable reminders",
    days: "Workdays",
    weekday0: "Sun",
    weekday1: "Mon",
    weekday2: "Tue",
    weekday3: "Wed",
    weekday4: "Thu",
    weekday5: "Fri",
    weekday6: "Sat",
    workPeriod: "Work hours",
    workStart: "Start time",
    workEnd: "End time",
    interval: "Reminder interval",
    testInterval: "Developer test interval \xB7 1 min",
    invalidTimes: "Choose a start time before the end time.",
    missingDays: "Select at least one workday.",
    save: "Save settings",
    cancel: "Cancel",
    heroTitle: "Move a little. Take a break.",
    heroDescription: "Start a randomly picked desk activity.",
    activityLibrary: "All activities",
    libraryDescription: "Browse by movement type and pick one to start.",
    backHome: "Back to activity home",
    categoryWalk: "Short walks",
    categoryUpper: "Neck, shoulders and arms",
    categorySeated: "Seated movements",
    categoryStanding: "Standing movements",
    startFromLibrary: "Start",
    activitySteps: "Movement steps",
    walkProgress: "Timer progress",
    walkDurationRange: "2\u20135 min",
    activitySafety: "Move within a comfortable range. Stop if you feel pain or noticeable discomfort.",
    walkDuration: "Walk duration",
    walkTimer: "Walk countdown",
    walkStart: "Start timer",
    walkExpired: "Time\u2019s up",
    shoulderUp: "Lift",
    shoulderBack: "Roll back",
    shoulderDown: "Relax down",
    demoPlay: "Play demo",
    demoStop: "Stop demo",
    demoReplay: "Replay demo",
    demoDetails: "Silent \xB7 12 sec",
    done: "Done",
    end: "End break",
    snooze: "In 10 minutes",
    snoozeNextPeriod: "Current work hours end within 10 minutes. The reminder interval will restart when work hours resume.",
    skip: "Skip"
  }
};
function message(key, params = {}) {
  const text = panelMessages.zh[key] ?? activityMessages.zh[key];
  return text.replace(/\{(\w+)\}/g, (_, name) => String(params[name]));
}
function activityText(t, card, field) {
  return t(`activity-${card}-${field}`);
}
function Button({ variant = "secondary", buttonRef, children, ...props }) {
  return (0, import_react3.createElement)("button", {
    type: "button",
    className: `dsh-exercise-button dsh-exercise-button--${variant}`,
    ref: buttonRef,
    ...props
  }, children);
}
function Choices({ label, options, selected, onChange }) {
  const selectedValues = Array.isArray(selected) ? selected : [selected];
  return (0, import_react3.createElement)(
    "div",
    { className: "dsh-exercise-choices", role: label ? "group" : void 0, "aria-label": label },
    options.map(({ value, text }) => (0, import_react3.createElement)(Button, {
      key: value,
      variant: "choice",
      "aria-pressed": selectedValues.includes(value),
      onClick: () => onChange(value)
    }, text))
  );
}
var activityGroups = [
  { variant: "walk", label: "categoryWalk", cards: ["walk"] },
  { variant: "upper", label: "categoryUpper", cards: ["shoulders", "chin-tuck", "neck-turn", "neck-side", "scapular", "cross-arm"] },
  { variant: "seated", label: "categorySeated", cards: ["seated-twist", "seated-march", "ankle-flex"] },
  { variant: "standing", label: "categoryStanding", cards: ["sit-stand"] }
];
function PlaySymbol() {
  return (0, import_react3.createElement)("span", { className: "dsh-exercise-play-symbol", "aria-hidden": true });
}
function Arrow({ back = false }) {
  return (0, import_react3.createElement)("span", { className: "dsh-exercise-arrow", "data-back": back, "aria-hidden": true });
}
function ActivityHero({ headingRef, onStart, t }) {
  return (0, import_react3.createElement)(
    "header",
    { className: "dsh-exercise-cover dsh-exercise-hero" },
    (0, import_react3.createElement)(CoverArtwork, { variant: "hero", className: "dsh-exercise-cover-art" }),
    (0, import_react3.createElement)(
      "div",
      { className: "dsh-exercise-cover-copy" },
      (0, import_react3.createElement)("h2", { ref: headingRef, tabIndex: -1 }, t("heroTitle")),
      (0, import_react3.createElement)("p", null, t("heroDescription")),
      (0, import_react3.createElement)(Button, { variant: "sport", onClick: onStart }, (0, import_react3.createElement)(PlaySymbol), t("start"))
    )
  );
}
function ActivityLibrary({ headingRef, onBack, onStart, t }) {
  return (0, import_react3.createElement)(
    import_react3.Fragment,
    null,
    (0, import_react3.createElement)(
      "header",
      { className: "dsh-exercise-library-header" },
      (0, import_react3.createElement)(Button, { variant: "quiet", onClick: onBack }, (0, import_react3.createElement)(Arrow, { back: true }), t("backHome")),
      (0, import_react3.createElement)("h2", { ref: headingRef, tabIndex: -1 }, t("activityLibrary")),
      (0, import_react3.createElement)("p", { className: "dsh-exercise-hint" }, t("libraryDescription"))
    ),
    activityGroups.map(({ label, variant, cards }) => (0, import_react3.createElement)(
      "div",
      { className: "dsh-exercise-library-group", key: variant },
      (0, import_react3.createElement)("h3", null, t(label)),
      (0, import_react3.createElement)("ul", null, cards.map((card) => {
        const title = activityText(t, card, "title");
        return (0, import_react3.createElement)("li", { key: card }, (0, import_react3.createElement)(
          Button,
          {
            variant: "activity-row",
            onClick: () => onStart(card)
          },
          (0, import_react3.createElement)("span", { className: "dsh-exercise-thumbnail" }, (0, import_react3.createElement)(CoverArtwork, { variant })),
          (0, import_react3.createElement)(
            "span",
            { className: "dsh-exercise-library-name" },
            title,
            card === "walk" && (0, import_react3.createElement)("span", { className: "dsh-exercise-hint" }, t("walkDurationRange"))
          ),
          (0, import_react3.createElement)("span", { className: "dsh-exercise-row-action" }, (0, import_react3.createElement)(PlaySymbol), (0, import_react3.createElement)("span", null, t("startFromLibrary")))
        ));
      }))
    ))
  );
}
function durationOptions(values, t) {
  return values.map((minutes) => ({ value: minutes, text: t("remainingMinutes", { minutes }) }));
}
function pad(number) {
  return String(number).padStart(2, "0");
}
function secondsUntil(end, now) {
  return Math.max(0, Math.ceil((end - now) / 1e3));
}
function nextReminderTime(nextAt, t, language) {
  const next = new Date(nextAt);
  return t("nextAt", {
    day: t(`weekday${next.getDay()}`),
    time: new Intl.DateTimeFormat(language || "zh", { hour: "numeric", minute: "2-digit" }).format(next)
  });
}
function ReminderStatus({ status, nextAt, now, debugInterval, t, language }) {
  const titles = {
    off: "statusOff",
    paused: "statusPaused",
    outside: "statusOutside",
    due: "statusDue"
  };
  const hasNext = Number.isFinite(nextAt);
  const counting = status === "waiting" && hasNext;
  const minutes = counting ? Math.ceil(secondsUntil(nextAt, now) / 60) : 0;
  const countdown = minutes < 60 ? t("remainingMinutes", { minutes }) : t("remainingHours", {
    hours: Math.floor(minutes / 60),
    minutes: minutes % 60
  });
  return (0, import_react3.createElement)(
    "div",
    { className: "dsh-exercise-status", "data-status": status },
    (0, import_react3.createElement)("div", { className: "dsh-exercise-clock", "aria-hidden": true }, (0, import_react3.createElement)("span")),
    (0, import_react3.createElement)(
      "div",
      { className: "dsh-exercise-status-copy" },
      (0, import_react3.createElement)("h3", null, t(counting ? "nextIn" : titles[status] ?? "statusWaiting")),
      counting && (0, import_react3.createElement)("div", { className: "dsh-exercise-countdown", role: "timer" }, countdown),
      hasNext && (status === "outside" || counting) && (0, import_react3.createElement)("p", null, nextReminderTime(nextAt, t, language)),
      !hasNext && ["waiting", "outside"].includes(status) && (0, import_react3.createElement)("p", null, t("noReminderPlan")),
      debugInterval && (0, import_react3.createElement)("p", null, t("testInterval"))
    )
  );
}
function workMinute(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}
function Settings({ id, settings, debugInterval, dispatch, onClose, t }) {
  const [changes, setChanges] = (0, import_react3.useState)({});
  const [submitted, setSubmitted] = (0, import_react3.useState)(false);
  const errorId = (0, import_react3.useId)();
  const draft = { ...settings, ...changes };
  const invalidTimes = !draft.start || !draft.end || draft.start >= draft.end;
  const missingDays = draft.enabled && draft.days.length === 0;
  const interval = debugInterval ? 1 : draft.interval;
  const shortPeriod = draft.enabled && !invalidTimes && workMinute(draft.end) - workMinute(draft.start) <= interval;
  let error;
  if (invalidTimes) error = "invalidTimes";
  else if (missingDays) error = "missingDays";
  else if (shortPeriod) error = "shortPeriod";
  const visibleError = submitted && error;
  function update(key, value) {
    setChanges((current) => ({ ...current, [key]: value }));
  }
  function toggleDay(day) {
    const nextDays = weekdays.filter((value) => value === day ? !draft.days.includes(value) : draft.days.includes(value));
    update("days", nextDays);
  }
  function save(event) {
    event.preventDefault();
    setSubmitted(true);
    if (error) return;
    dispatch({ type: "settings", settings: draft });
    onClose();
  }
  return (0, import_react3.createElement)(
    "form",
    { id, className: "dsh-exercise-settings", onSubmit: save },
    (0, import_react3.createElement)(
      "label",
      { className: "dsh-exercise-switch" },
      (0, import_react3.createElement)("span", null, t("enabled")),
      (0, import_react3.createElement)("input", {
        type: "checkbox",
        role: "switch",
        checked: draft.enabled,
        onChange: (event) => update("enabled", event.target.checked)
      }),
      (0, import_react3.createElement)("span", { className: "dsh-exercise-switch-track", "aria-hidden": true })
    ),
    (0, import_react3.createElement)(
      "fieldset",
      { "aria-describedby": visibleError === "missingDays" ? errorId : void 0 },
      (0, import_react3.createElement)("legend", null, t("days")),
      (0, import_react3.createElement)(Choices, {
        options: weekdays.map((value) => ({ value, text: t(`weekday${value}`) })),
        selected: draft.days,
        onChange: toggleDay
      })
    ),
    (0, import_react3.createElement)(
      "fieldset",
      null,
      (0, import_react3.createElement)("legend", null, t("workPeriod")),
      (0, import_react3.createElement)(
        "div",
        { className: "dsh-exercise-time-fields" },
        ["start", "end"].map((key) => (0, import_react3.createElement)(
          "label",
          { key },
          (0, import_react3.createElement)("span", null, t(key === "start" ? "workStart" : "workEnd")),
          (0, import_react3.createElement)("input", {
            type: "time",
            value: draft[key],
            onChange: (event) => update(key, event.target.value),
            "aria-invalid": visibleError === "invalidTimes" || visibleError === "shortPeriod" || void 0,
            "aria-describedby": visibleError === "invalidTimes" || visibleError === "shortPeriod" ? errorId : void 0
          })
        ))
      )
    ),
    (0, import_react3.createElement)(
      "fieldset",
      null,
      (0, import_react3.createElement)("legend", null, t("interval")),
      (0, import_react3.createElement)(Choices, {
        options: durationOptions(reminderIntervals, t),
        selected: draft.interval,
        onChange: (value) => update("interval", value)
      })
    ),
    visibleError && (0, import_react3.createElement)("p", { id: errorId, className: "dsh-exercise-error", role: "alert" }, t(visibleError)),
    (0, import_react3.createElement)(
      "div",
      { className: "dsh-exercise-actions" },
      (0, import_react3.createElement)(Button, { variant: "primary", type: "submit" }, t("save")),
      (0, import_react3.createElement)(Button, { onClick: onClose }, t("cancel"))
    )
  );
}
function WalkTimer({ activity, now, dispatch, t }) {
  const total = activity.walkMinutes * 60;
  const started = Number.isFinite(activity.walkEndsAt);
  const remaining = started ? Math.min(total, secondsUntil(activity.walkEndsAt, now)) : total;
  const expired = started && remaining === 0;
  const timerRef = (0, import_react3.useRef)(null);
  const labelId = (0, import_react3.useId)();
  function startWalk() {
    timerRef.current?.focus({ preventScroll: true });
    dispatch({ type: "walk", minutes: activity.walkMinutes });
  }
  return (0, import_react3.createElement)(
    import_react3.Fragment,
    null,
    (0, import_react3.createElement)(
      "div",
      { className: "dsh-exercise-walk-timer" },
      (0, import_react3.createElement)("p", { id: labelId }, t("walkTimer")),
      (0, import_react3.createElement)(
        "div",
        { ref: timerRef, role: "timer", tabIndex: -1, "aria-labelledby": labelId },
        `${pad(Math.floor(remaining / 60))}:${pad(remaining % 60)}`
      ),
      (0, import_react3.createElement)("progress", { max: total, value: total - remaining, "aria-label": t("walkProgress") }),
      (0, import_react3.createElement)("div", { role: "status" }, expired && t("walkExpired")),
      !started && (0, import_react3.createElement)(
        "div",
        { className: "dsh-exercise-walk-controls" },
        (0, import_react3.createElement)(Choices, {
          label: t("walkDuration"),
          options: durationOptions(walkDurations, t),
          selected: activity.walkMinutes,
          onChange: (minutes) => dispatch({ type: "walk-duration", minutes })
        }),
        (0, import_react3.createElement)(Button, { onClick: startWalk }, (0, import_react3.createElement)(PlaySymbol), t("walkStart"))
      )
    )
  );
}
function ShoulderDemo({ t }) {
  const [playback, setPlayback] = (0, import_react3.useState)("ready");
  const playing = playback === "playing";
  (0, import_react3.useEffect)(() => {
    if (!playing) return;
    const timeout = setTimeout(() => setPlayback("ended"), demoDuration);
    return () => clearTimeout(timeout);
  }, [playing]);
  return (0, import_react3.createElement)(
    "div",
    { className: "dsh-exercise-demo", "data-playing": playing },
    (0, import_react3.createElement)(
      "div",
      { className: "dsh-exercise-demo-stage", "aria-hidden": true },
      (0, import_react3.createElement)(
        "div",
        { className: "dsh-exercise-avatar" },
        (0, import_react3.createElement)("div", { className: "dsh-exercise-avatar-motion" }),
        (0, import_react3.createElement)("div", { className: "dsh-exercise-avatar-torso" }),
        (0, import_react3.createElement)("div", { className: "dsh-exercise-avatar-neck" }),
        (0, import_react3.createElement)("div", { className: "dsh-exercise-avatar-head" }),
        (0, import_react3.createElement)("div", { className: "dsh-exercise-avatar-arm" })
      ),
      (0, import_react3.createElement)(
        "div",
        { className: "dsh-exercise-demo-phases" },
        ["shoulderUp", "shoulderBack", "shoulderDown"].map((key) => (0, import_react3.createElement)("span", { key }, t(key)))
      )
    ),
    (0, import_react3.createElement)(
      "div",
      { className: "dsh-exercise-demo-control" },
      (0, import_react3.createElement)(
        Button,
        { onClick: () => setPlayback(playing ? "ready" : "playing") },
        (0, import_react3.createElement)("span", { className: "dsh-exercise-play-symbol", "aria-hidden": true }),
        t(playing ? "demoStop" : playback === "ended" ? "demoReplay" : "demoPlay")
      ),
      (0, import_react3.createElement)("span", { className: "dsh-exercise-hint" }, t("demoDetails"))
    )
  );
}
function ActivityCard({ activity, now, dispatch, headingRef, t }) {
  const { card } = activity;
  const { label, variant } = activityGroups.find(({ cards }) => cards.includes(card));
  let media;
  if (card === "walk") media = (0, import_react3.createElement)(WalkTimer, { activity, now, dispatch, t });
  else if (card === "shoulders") media = (0, import_react3.createElement)(ShoulderDemo, { t });
  else media = (0, import_react3.createElement)(ActivityDemo, { card, t });
  return (0, import_react3.createElement)(
    import_react3.Fragment,
    null,
    (0, import_react3.createElement)(
      "header",
      { className: "dsh-exercise-cover dsh-exercise-session-cover" },
      (0, import_react3.createElement)(CoverArtwork, { variant, className: "dsh-exercise-cover-art" }),
      (0, import_react3.createElement)(
        "div",
        { className: "dsh-exercise-cover-copy" },
        (0, import_react3.createElement)("p", null, t(label)),
        (0, import_react3.createElement)("h2", { ref: headingRef, tabIndex: -1 }, activityText(t, card, "title"))
      )
    ),
    (0, import_react3.createElement)("p", { className: "dsh-exercise-session-setup" }, activityText(t, card, "setup")),
    media,
    (0, import_react3.createElement)(
      "div",
      { className: "dsh-exercise-instructions" },
      (0, import_react3.createElement)("h3", null, t("activitySteps")),
      (0, import_react3.createElement)(
        "ol",
        { className: "dsh-exercise-steps" },
        ["step1", "step2", "step3"].map((step) => (0, import_react3.createElement)("li", { key: step }, activityText(t, card, step)))
      ),
      (0, import_react3.createElement)("p", { className: "dsh-exercise-hint" }, t("activitySafety"))
    )
  );
}
function Panel({ view, now, dispatch, coordinationMessage, language, t = message }) {
  const [libraryOpen, setLibraryOpen] = (0, import_react3.useState)(false);
  const [settingsOpen, setSettingsOpen] = (0, import_react3.useState)(false);
  const [resetFeedback, setResetFeedback] = (0, import_react3.useState)(false);
  const settingsId = (0, import_react3.useId)();
  const panelRef = (0, import_react3.useRef)(null);
  const libraryButtonRef = (0, import_react3.useRef)(null);
  const settingsButtonRef = (0, import_react3.useRef)(null);
  const headingRef = (0, import_react3.useRef)(null);
  const focusRequest = (0, import_react3.useRef)(null);
  const activity = view.activity;
  const inActivity = view.status === "activity" && Boolean(activity);
  const screen = inActivity ? "session" : libraryOpen ? "library" : "home";
  (0, import_react3.useEffect)(() => {
    panelRef.current.scrollTop = 0;
    if (focusRequest.current?.screen === screen) {
      const { ref } = focusRequest.current;
      ref.current?.focus({ preventScroll: ref !== libraryButtonRef });
      focusRequest.current = null;
    }
    if (screen === "session") {
      setLibraryOpen(false);
      setSettingsOpen(false);
      setResetFeedback(false);
    }
  }, [screen]);
  (0, import_react3.useEffect)(() => {
    if (!resetFeedback) return;
    const timeout = setTimeout(() => setResetFeedback(false), 3e3);
    return () => clearTimeout(timeout);
  }, [resetFeedback]);
  function dispatchActivity(action) {
    return dispatch({ ...action, activityId: activity.id });
  }
  async function changeActivity(action) {
    const request = { screen: inActivity ? "home" : "session", ref: headingRef };
    focusRequest.current = request;
    const committed = await (inActivity ? dispatchActivity(action) : dispatch(action));
    if (committed === false && focusRequest.current === request) focusRequest.current = null;
  }
  function toggleLibrary(open) {
    focusRequest.current = open ? { screen: "library", ref: headingRef } : { screen: "home", ref: libraryButtonRef };
    setLibraryOpen(open);
  }
  function closeSettings() {
    setSettingsOpen(false);
    settingsButtonRef.current?.focus();
  }
  const coordination = coordinationMessage && (0, import_react3.createElement)("p", {
    className: "dsh-exercise-hint",
    role: "status"
  }, coordinationMessage);
  if (inActivity) {
    return (0, import_react3.createElement)(
      "section",
      { ref: panelRef, className: "dsh-exercise-panel dsh-exercise-session" },
      (0, import_react3.createElement)(ActivityCard, { key: activity.id, activity, now, dispatch: dispatchActivity, headingRef, t }),
      coordination,
      (0, import_react3.createElement)(
        "div",
        { className: "dsh-exercise-session-actions" },
        (0, import_react3.createElement)(Button, { variant: "sport", onClick: () => changeActivity({ type: "done" }) }, t("done")),
        (0, import_react3.createElement)(Button, { onClick: () => changeActivity({ type: "end" }) }, t("end"))
      )
    );
  }
  if (libraryOpen) {
    return (0, import_react3.createElement)(
      "section",
      { ref: panelRef, className: "dsh-exercise-panel dsh-exercise-library" },
      (0, import_react3.createElement)(ActivityLibrary, {
        headingRef,
        onBack: () => toggleLibrary(false),
        onStart: (card) => changeActivity({ type: "start", card }),
        t
      })
    );
  }
  const paused = view.status === "paused";
  return (0, import_react3.createElement)(
    "section",
    { ref: panelRef, className: "dsh-exercise-panel" },
    (0, import_react3.createElement)(ActivityHero, { headingRef, onStart: () => changeActivity({ type: "start" }), t }),
    (0, import_react3.createElement)(
      Button,
      {
        variant: "library",
        buttonRef: libraryButtonRef,
        onClick: () => toggleLibrary(true)
      },
      (0, import_react3.createElement)("span", { className: "dsh-exercise-library-symbol", "aria-hidden": true }),
      t("activityLibrary"),
      (0, import_react3.createElement)(Arrow)
    ),
    (0, import_react3.createElement)(
      "div",
      { className: "dsh-exercise-reminders" },
      coordination || (0, import_react3.createElement)(ReminderStatus, {
        status: view.status,
        nextAt: view.nextAt,
        now,
        debugInterval: view.debugInterval,
        t,
        language
      }),
      (0, import_react3.createElement)(
        "div",
        { className: "dsh-exercise-settings-bar" },
        (0, import_react3.createElement)(Button, {
          variant: "quiet",
          buttonRef: settingsButtonRef,
          "aria-expanded": settingsOpen,
          "aria-controls": settingsOpen ? settingsId : void 0,
          onClick: () => setSettingsOpen((open) => !open)
        }, (0, import_react3.createElement)("span", { className: "dsh-exercise-disclosure", "aria-hidden": true }), t("settings")),
        view.settings.enabled && (0, import_react3.createElement)(Button, {
          variant: "quiet",
          onClick: () => dispatch({ type: paused ? "resume" : "pause" })
        }, t(paused ? "resume" : "pause")),
        (0, import_react3.createElement)(Button, {
          variant: "quiet",
          onClick: async () => {
            const committed = await dispatch({ type: "reset", activityId: null });
            if (committed !== false) setResetFeedback(true);
          }
        }, t("reset"))
      ),
      (0, import_react3.createElement)("div", { role: "status", className: "dsh-exercise-feedback" }, resetFeedback && t("resetFeedback")),
      settingsOpen && (0, import_react3.createElement)(Settings, {
        id: settingsId,
        settings: view.settings,
        debugInterval: view.debugInterval,
        dispatch,
        onClose: closeSettings,
        t
      })
    )
  );
}
function Reminder({ view, now, dispatch, onStart, t = message }) {
  const titleId = (0, import_react3.useId)();
  const root = (0, import_react3.useRef)(null);
  const previousFocus = (0, import_react3.useRef)(null);
  const notice = view.notice;
  (0, import_react3.useEffect)(() => {
    const element = root.current;
    if (!element) return;
    return () => {
      const target = previousFocus.current;
      if (typeof target?.focus !== "function") return;
      queueMicrotask(() => {
        const doc = element.ownerDocument;
        if (!element.isConnected && target.isConnected && doc.hasFocus() && doc.activeElement === doc.body) {
          target.focus({ preventScroll: true });
        }
      });
    };
  }, [notice?.id]);
  function rememberFocus(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) previousFocus.current = event.relatedTarget;
  }
  function forgetFocus(event) {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) previousFocus.current = null;
  }
  function respond(type) {
    dispatch({ type, id: notice.id });
  }
  if (!notice) return null;
  const end = new Date(now);
  const [hours, minutes] = view.settings.end.split(":").map(Number);
  end.setHours(hours, minutes, 0, 0);
  const snoozeHelp = now + 6e5 >= end.getTime() ? t("snoozeNextPeriod") : void 0;
  return (0, import_react3.createElement)(
    "aside",
    {
      ref: root,
      className: "dsh-exercise-notice",
      "aria-labelledby": titleId,
      "data-window-drag-exclude": "",
      onFocus: rememberFocus,
      onBlur: forgetFocus
    },
    (0, import_react3.createElement)(
      "div",
      { className: "dsh-exercise-notice-title" },
      (0, import_react3.createElement)("div", { className: "dsh-exercise-clock", "aria-hidden": true }, (0, import_react3.createElement)("span")),
      (0, import_react3.createElement)("h2", { id: titleId }, activityText(t, notice.card, "prompt"))
    ),
    (0, import_react3.createElement)(
      "div",
      { className: "dsh-exercise-actions" },
      (0, import_react3.createElement)(Button, { variant: "primary", onClick: onStart }, t("start")),
      (0, import_react3.createElement)(Button, {
        title: snoozeHelp,
        "aria-description": snoozeHelp,
        onClick: () => respond("snooze")
      }, t("snooze")),
      (0, import_react3.createElement)(Button, { variant: "quiet", onClick: () => respond("skip") }, t("skip"))
    )
  );
}

// styles.css
var styles_default = ".dsh-exercise-panel,\n.dsh-exercise-notice {\n  box-sizing: border-box;\n  color: var(--dsw-alias-label-primary, CanvasText);\n  font: inherit;\n  font-size: 0.9375rem;\n  line-height: 1.5;\n  overflow-wrap: anywhere;\n}\n\n.dsh-exercise-panel,\n.dsh-exercise-notice {\n  --dsh-exercise-ink: #0a211b;\n  --dsh-exercise-lime: #ddfa62;\n  --dsh-exercise-lime-hover: #edff9a;\n  --dsh-exercise-cover-text: #f3f8eb;\n  --dsh-exercise-cover-muted: #d2e3d5;\n}\n\n.dsh-exercise-panel {\n  width: 100%;\n  min-width: 0;\n  min-height: 0;\n  max-height: 100%;\n  overflow: auto;\n  padding: clamp(10px, 4%, 22px);\n  display: grid;\n  align-content: start;\n  gap: 18px;\n  container-type: inline-size;\n}\n\n.dsh-exercise-panel :is(h2, h3, p),\n.dsh-exercise-notice h2 {\n  margin: 0;\n}\n\n.dsh-exercise-panel h3,\n.dsh-exercise-notice h2 {\n  font-size: 1rem;\n  line-height: 1.35;\n  font-weight: 650;\n}\n\n.dsh-exercise-cover {\n  display: grid;\n  align-items: end;\n  position: relative;\n  isolation: isolate;\n  box-sizing: border-box;\n  min-width: 0;\n  overflow: hidden;\n  border-radius: 18px;\n  color: var(--dsh-exercise-cover-text);\n  background: var(--dsh-exercise-ink);\n}\n\n.dsh-exercise-cover .dsh-exercise-cover-art,\n.dsh-exercise-cover::after {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n}\n\n.dsh-exercise-cover::after {\n  content: '';\n  background: linear-gradient(0deg,\n    var(--dsh-exercise-ink) 0%, rgba(10, 33, 27, 0.8) 56%,\n    transparent 87%);\n  pointer-events: none;\n}\n\n.dsh-exercise-cover-copy {\n  position: relative;\n  z-index: 1;\n  min-width: 0;\n  padding: clamp(14px, 6cqi, 26px);\n  display: grid;\n  gap: 8px;\n  justify-items: start;\n}\n\n.dsh-exercise-cover-copy h2,\n.dsh-exercise-library-header h2 {\n  font-size: clamp(1.625rem, 9cqi, 2.375rem);\n  line-height: 1.09;\n  font-weight: 760;\n  letter-spacing: -0.035em;\n  text-wrap: balance;\n}\n\n.dsh-exercise-cover-copy p {\n  color: var(--dsh-exercise-cover-muted);\n  font-size: 0.875rem;\n}\n\n.dsh-exercise-hero {\n  min-height: clamp(285px, 94cqi, 398px);\n}\n\n.dsh-exercise-hero .dsh-exercise-cover-copy {\n  padding-block-start: 106px;\n}\n\n.dsh-exercise-hero h2 {\n  max-width: 15ch;\n}\n\n.dsh-exercise-hero .dsh-exercise-button {\n  width: 100%;\n  margin-top: 4px;\n}\n\n.dsh-exercise-reminders {\n  min-width: 0;\n  display: grid;\n  gap: 8px;\n}\n\n.dsh-exercise-status {\n  display: flex;\n  align-items: flex-start;\n  min-width: 0;\n  gap: 11px;\n}\n\n.dsh-exercise-clock {\n  width: 36px;\n  height: 36px;\n  flex: none;\n  display: grid;\n  place-items: center;\n  border-radius: 10px;\n  background: var(--dsw-alias-bg-module-platform, Canvas);\n  color: var(--dsw-alias-label-secondary, CanvasText);\n}\n\n.dsh-exercise-status[data-status='due'] .dsh-exercise-clock,\n.dsh-exercise-notice .dsh-exercise-clock {\n  color: var(--dsw-alias-state-business-primary, Highlight);\n}\n\n.dsh-exercise-clock span {\n  position: relative;\n  width: 16px;\n  height: 16px;\n  border: 1.5px solid currentColor;\n  border-radius: 50%;\n  corner-shape: round;\n  box-sizing: border-box;\n}\n\n.dsh-exercise-clock span::after {\n  content: '';\n  position: absolute;\n  top: 2.5px;\n  left: 6px;\n  width: 4px;\n  height: 5px;\n  border-inline-start: 1.5px solid currentColor;\n  border-bottom: 1.5px solid currentColor;\n}\n\n.dsh-exercise-status-copy {\n  min-width: 0;\n  align-self: center;\n  display: grid;\n  gap: 4px;\n}\n\n.dsh-exercise-status-copy p,\n.dsh-exercise-hint,\n.dsh-exercise-feedback {\n  color: var(--dsw-alias-label-secondary, CanvasText);\n  font-size: 0.8125rem;\n}\n\n.dsh-exercise-countdown {\n  font-size: clamp(1.25rem, 4vw, 1.75rem);\n  font-weight: 650;\n  line-height: 1.18;\n  font-variant-numeric: tabular-nums;\n}\n\n.dsh-exercise-actions,\n.dsh-exercise-choices,\n.dsh-exercise-settings-bar,\n.dsh-exercise-demo-control {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px;\n}\n\n.dsh-exercise-button {\n  box-sizing: border-box;\n  max-width: 100%;\n  min-height: 34px;\n  padding: 6px 11px;\n  border: 1px solid var(--dsw-alias-border-l2, ButtonBorder);\n  border-radius: 8px;\n  background: var(--dsw-alias-bg-layer-1, ButtonFace);\n  color: var(--dsw-alias-label-primary, ButtonText);\n  font: inherit;\n  font-size: 0.875rem;\n  font-weight: 550;\n  line-height: 1.35;\n  cursor: pointer;\n}\n\n.dsh-exercise-button:hover {\n  background: var(--dsw-alias-bg-module-platform, ButtonFace);\n  border-color: var(--dsw-alias-border-l3, ButtonBorder);\n}\n\n.dsh-exercise-button--primary {\n  border-color: transparent;\n  background: var(--dsw-alias-button-primary-fill, Highlight);\n  color: var(--dsw-alias-label-primary-foreground, HighlightText);\n}\n\n.dsh-exercise-button--primary:hover {\n  border-color: transparent;\n  background: var(--dsw-alias-button-primary-hover, Highlight);\n}\n\n.dsh-exercise-button--sport,\n.dsh-exercise-button--sport:hover {\n  min-height: 44px;\n  padding: 9px 14px;\n  border-color: transparent;\n  border-radius: 999px;\n  background: var(--dsh-exercise-lime);\n  color: var(--dsh-exercise-ink);\n  font-weight: 750;\n}\n\n.dsh-exercise-button--sport:hover {\n  background: var(--dsh-exercise-lime-hover);\n}\n\n.dsh-exercise-button--quiet {\n  border-color: transparent;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary, CanvasText);\n}\n\n.dsh-exercise-button--choice[aria-pressed='true'] {\n  border-color: var(--dsw-alias-border-selected, Highlight);\n  background: var(--dsw-alias-button-ghost-active-fill, SelectedItem);\n  color: var(--dsw-alias-label-primary, SelectedItemText);\n  font-weight: 650;\n}\n\n.dsh-exercise-panel :focus-visible,\n.dsh-exercise-notice :focus-visible,\n.dsh-exercise-switch input:focus-visible + .dsh-exercise-switch-track {\n  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, Highlight));\n  outline-offset: 2px;\n}\n\n.dsh-exercise-cover :focus-visible {\n  outline-color: var(--dsh-exercise-cover-text);\n}\n\n.dsh-exercise-panel :focus:not(:focus-visible) {\n  outline: none;\n}\n\n.dsh-exercise-feedback:empty {\n  display: none;\n}\n\n.dsh-exercise-button--library {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: center;\n  gap: 10px;\n  min-height: 51px;\n  padding: 10px 12px;\n  text-align: start;\n  font-weight: 700;\n}\n\n.dsh-exercise-library-symbol {\n  width: 1rem;\n  height: 1rem;\n  background: linear-gradient(currentColor 0 0) 0 0 / 43% 43%,\n    linear-gradient(currentColor 0 0) 100% 0 / 43% 43%,\n    linear-gradient(currentColor 0 0) 0 100% / 43% 43%,\n    linear-gradient(currentColor 0 0) 100% 100% / 43% 43%;\n  background-repeat: no-repeat;\n  color: var(--dsw-alias-label-secondary, CanvasText);\n}\n\n.dsh-exercise-arrow {\n  display: inline-block;\n  box-sizing: border-box;\n  width: 8px;\n  height: 8px;\n  border-block-start: 2px solid currentColor;\n  border-inline-end: 2px solid currentColor;\n  transform: rotate(45deg);\n}\n\n.dsh-exercise-arrow[data-back='true'] {\n  margin-inline-end: 8px;\n  transform: rotate(-135deg);\n}\n\n.dsh-exercise-library {\n  gap: 22px;\n}\n\n.dsh-exercise-library-header {\n  display: grid;\n  justify-items: start;\n  gap: 7px;\n}\n\n.dsh-exercise-library-header button {\n  margin-inline-start: -6px;\n}\n\n.dsh-exercise-library-group {\n  display: grid;\n  gap: 7px;\n  min-width: 0;\n}\n\n.dsh-exercise-library-group h3 {\n  font-size: 0.8125rem;\n  color: var(--dsw-alias-label-secondary, CanvasText);\n}\n\n.dsh-exercise-library-group ul {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  border-block-start: 1px solid var(--dsw-alias-border-l2, ButtonBorder);\n}\n\n.dsh-exercise-library-group li + li {\n  border-block-start: 1px solid var(--dsw-alias-border-l2, ButtonBorder);\n}\n\n.dsh-exercise-button--activity-row {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: center;\n  width: 100%;\n  min-height: 56px;\n  gap: clamp(6px, 4cqi, 14px);\n  padding: 7px 5px;\n  border-color: transparent;\n  background: transparent;\n  text-align: start;\n}\n\n.dsh-exercise-button--activity-row:hover {\n  border-color: transparent;\n}\n\n.dsh-exercise-thumbnail {\n  display: block;\n  width: clamp(42px, 19cqi, 68px);\n  aspect-ratio: 1.3;\n  overflow: hidden;\n  border-radius: 6px;\n  background: var(--dsh-exercise-ink);\n}\n\n.dsh-exercise-library-name {\n  display: grid;\n  gap: 2px;\n  min-width: 0;\n  font-weight: 700;\n}\n\n.dsh-exercise-library-name .dsh-exercise-hint {\n  font-weight: 450;\n}\n\n.dsh-exercise-row-action {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 0.8125rem;\n  color: var(--dsw-alias-label-secondary, CanvasText);\n}\n\n.dsh-exercise-row-action .dsh-exercise-play-symbol {\n  margin: 0;\n}\n\n.dsh-exercise-settings-bar {\n  gap: 2px;\n  margin-inline: -5px;\n}\n\n.dsh-exercise-settings-bar button {\n  padding-inline: 5px;\n}\n\n.dsh-exercise-disclosure {\n  display: inline-block;\n  width: 6px;\n  height: 6px;\n  margin-inline-end: 8px;\n  margin-bottom: 2px;\n  border-bottom: 1.5px solid currentColor;\n  border-inline-end: 1.5px solid currentColor;\n  transform: rotate(-45deg);\n}\n\n.dsh-exercise-button[aria-expanded='true'] .dsh-exercise-disclosure {\n  transform: rotate(45deg);\n}\n\n.dsh-exercise-settings {\n  display: grid;\n  gap: 14px;\n}\n\n.dsh-exercise-settings fieldset {\n  display: grid;\n  min-inline-size: 0;\n  gap: 6px;\n  margin: 0;\n  padding: 0;\n  border: 0;\n}\n\n.dsh-exercise-settings legend {\n  padding: 0;\n  margin-bottom: 6px;\n  font-weight: 650;\n}\n\n.dsh-exercise-switch {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  min-height: 32px;\n  font-weight: 650;\n  cursor: pointer;\n}\n\n.dsh-exercise-switch input {\n  position: absolute;\n  inset-inline-end: 0;\n  width: 38px;\n  height: 24px;\n  margin: 0;\n  opacity: 0;\n}\n\n.dsh-exercise-switch-track {\n  position: relative;\n  box-sizing: border-box;\n  width: 36px;\n  height: 21px;\n  flex: none;\n  border: 1px solid var(--dsw-alias-border-l3, ButtonBorder);\n  border-radius: 999px;\n  corner-shape: round;\n  background: var(--dsw-alias-bg-overlay, ButtonFace);\n  pointer-events: none;\n}\n\n.dsh-exercise-switch-track::after {\n  content: '';\n  position: absolute;\n  inset: 2px auto auto 2px;\n  width: 15px;\n  height: 15px;\n  box-sizing: border-box;\n  border: 1px solid var(--dsw-alias-border-l2, ButtonBorder);\n  border-radius: 50%;\n  corner-shape: round;\n  background: var(--dsw-alias-switch-thumb, Canvas);\n}\n\n.dsh-exercise-switch input:checked + .dsh-exercise-switch-track {\n  background: var(--dsw-alias-button-info-fill, Highlight);\n}\n\n.dsh-exercise-switch input:checked + .dsh-exercise-switch-track::after {\n  inset-inline: auto 2px;\n}\n\n.dsh-exercise-time-fields {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 108px), 1fr));\n  gap: 8px;\n}\n\n.dsh-exercise-time-fields label {\n  color: var(--dsw-alias-label-secondary, CanvasText);\n  font-size: 0.8125rem;\n}\n\n.dsh-exercise-time-fields input {\n  display: block;\n  box-sizing: border-box;\n  width: 100%;\n  min-width: 0;\n  min-height: 34px;\n  padding: 4px 7px;\n  margin-top: 4px;\n  background: var(--dsw-alias-bg-layer-1, Field);\n  color: var(--dsw-alias-label-primary, FieldText);\n  border: 1px solid var(--dsw-alias-border-l2, ButtonBorder);\n  border-radius: 8px;\n  font: inherit;\n}\n\n.dsh-exercise-time-fields input[aria-invalid='true'] {\n  border-color: var(--dsw-alias-state-error-primary, currentColor);\n}\n\n.dsh-exercise-error {\n  color: var(--dsw-alias-state-error-primary, currentColor);\n}\n\n.dsh-exercise-session {\n  isolation: isolate;\n  gap: 15px;\n  scroll-padding-block-end: 84px;\n}\n\n.dsh-exercise-session-cover {\n  min-height: clamp(160px, 61cqi, 262px);\n  border-radius: 14px;\n}\n\n.dsh-exercise-session-cover .dsh-exercise-cover-copy {\n  padding-block-start: 74px;\n}\n\n.dsh-exercise-session-cover h2 {\n  font-size: clamp(1.5rem, 8cqi, 2rem);\n}\n\n.dsh-exercise-session-cover p {\n  font-size: 0.75rem;\n  font-weight: 650;\n}\n\n.dsh-exercise-session-setup,\n.dsh-exercise-steps {\n  color: var(--dsw-alias-label-primary, CanvasText);\n}\n\n.dsh-exercise-instructions {\n  display: grid;\n  gap: 9px;\n  min-width: 0;\n  padding-top: 12px;\n  border-top: 1px solid var(--dsw-alias-border-l2, ButtonBorder);\n}\n\n.dsh-exercise-steps {\n  display: grid;\n  gap: 9px;\n  margin: 0;\n  padding-inline-start: 1.45em;\n}\n\n.dsh-exercise-steps li {\n  padding-inline-start: 2px;\n}\n\n.dsh-exercise-steps li::marker {\n  font-weight: 750;\n  font-variant-numeric: tabular-nums;\n}\n\n.dsh-exercise-session-actions {\n  position: sticky;\n  z-index: 2;\n  inset-block-end: 0;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  padding: 9px 0 3px;\n  border-top: 1px solid var(--dsw-alias-border-l2, ButtonBorder);\n  background: var(--dsw-alias-bg-layer-1, Canvas);\n}\n\n.dsh-exercise-session-actions button {\n  flex: 1 1 auto;\n  min-width: 0;\n  min-height: 44px;\n  border-radius: 999px;\n}\n\n.dsh-exercise-walk-timer {\n  min-width: 0;\n  padding: 13px 12px;\n  border: 1px solid var(--dsw-alias-border-l2, ButtonBorder);\n  border-radius: 10px;\n  text-align: center;\n}\n\n.dsh-exercise-walk-timer > p {\n  color: var(--dsw-alias-label-secondary, CanvasText);\n  font-size: 0.8125rem;\n}\n\n.dsh-exercise-walk-timer [role='timer'] {\n  width: fit-content;\n  max-width: 100%;\n  margin-inline: auto;\n  font-size: clamp(2.375rem, 17cqi, 3.625rem);\n  font-weight: 750;\n  line-height: 1.15;\n  letter-spacing: -0.04em;\n  font-variant-numeric: tabular-nums;\n}\n\n.dsh-exercise-walk-timer progress {\n  display: block;\n  width: min(100%, 18rem);\n  height: 8px;\n  margin: 9px auto 0;\n  accent-color: var(--dsw-alias-state-business-primary, Highlight);\n}\n\n.dsh-exercise-walk-timer [role='status'] {\n  font-weight: 650;\n}\n\n.dsh-exercise-walk-timer [role='status']:not(:empty) {\n  margin-top: 8px;\n}\n\n.dsh-exercise-walk-controls {\n  display: grid;\n  justify-items: center;\n  gap: 9px;\n  margin-top: 11px;\n}\n\n.dsh-exercise-walk-controls .dsh-exercise-choices {\n  justify-content: center;\n}\n\n.dsh-exercise-demo {\n  min-width: 0;\n  display: grid;\n  gap: 8px;\n}\n\n.dsh-exercise-demo-stage {\n  display: grid;\n  justify-items: center;\n  gap: 7px;\n  padding: 10px;\n  border-radius: 8px;\n  background: var(--dsw-alias-illustration-background, Canvas);\n}\n\n/* Side profile: the shoulder follows one loop up, back, and down. */\n.dsh-exercise-avatar {\n  position: relative;\n  width: 108px;\n  max-width: 100%;\n  height: 92px;\n}\n\n.dsh-exercise-avatar div {\n  position: absolute;\n  box-sizing: border-box;\n}\n\n.dsh-exercise-avatar-head {\n  left: 36px;\n  top: 4px;\n  width: 26px;\n  height: 26px;\n  border: 1.5px solid var(--dsw-alias-label-secondary, CanvasText);\n  border-radius: 50%;\n  corner-shape: round;\n  background: var(--dsw-alias-illustration-surface, Canvas);\n}\n\n.dsh-exercise-avatar-head::before {\n  content: '';\n  position: absolute;\n  top: 11px;\n  left: -5px;\n  border-right: 5px solid var(--dsw-alias-label-secondary, CanvasText);\n  border-top: 4px solid transparent;\n}\n\n.dsh-exercise-avatar-neck {\n  top: 27px;\n  left: 48px;\n  width: 11px;\n  height: 14px;\n  border-inline: 1.5px solid var(--dsw-alias-label-secondary, CanvasText);\n  background: var(--dsw-alias-illustration-surface, Canvas);\n}\n\n.dsh-exercise-avatar-torso {\n  top: 37px;\n  left: 38px;\n  width: 32px;\n  height: 50px;\n  border: 1.5px solid var(--dsw-alias-label-secondary, CanvasText);\n  border-radius: 12px 10px 3px 3px;\n  background: var(--dsw-alias-illustration-surface, Canvas);\n}\n\n.dsh-exercise-avatar-arm {\n  top: 42px;\n  left: 55px;\n  width: 11px;\n  height: 42px;\n  border-radius: 999px;\n  corner-shape: round;\n  background: var(--dsw-alias-label-secondary, CanvasText);\n  transform-origin: 50% 5px;\n}\n\n.dsh-exercise-avatar-arm::before {\n  content: '';\n  position: absolute;\n  width: 8px;\n  height: 8px;\n  top: 2px;\n  left: 1.5px;\n  border-radius: 50%;\n  corner-shape: round;\n  background: var(--dsw-alias-illustration-background, Canvas);\n}\n\n.dsh-exercise-avatar-motion {\n  top: 32px;\n  left: 51px;\n  width: 26px;\n  height: 23px;\n  border: 1.5px dashed var(--dsw-alias-label-tertiary, CanvasText);\n  border-radius: 50%;\n  corner-shape: round;\n}\n\n.dsh-exercise-demo-phases {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 4px;\n  color: var(--dsw-alias-label-secondary, CanvasText);\n  font-size: 0.75rem;\n}\n\n.dsh-exercise-demo-phases span {\n  padding: 2px 6px;\n  border: 1px solid transparent;\n  border-radius: 5px;\n}\n\n.dsh-exercise-play-symbol {\n  display: inline-block;\n  width: 0;\n  height: 0;\n  margin-inline-end: 6px;\n  border-inline-start: 7px solid currentColor;\n  border-block: 4px solid transparent;\n}\n\n.dsh-exercise-demo[data-playing='true'] .dsh-exercise-play-symbol {\n  width: 7px;\n  height: 7px;\n  border: 0;\n  background: currentColor;\n}\n\n.dsh-exercise-demo[data-playing='true'] .dsh-exercise-avatar-arm {\n  animation: dsh-exercise-roll 4s ease-in-out 3;\n}\n\n.dsh-exercise-demo-phases span {\n  position: relative;\n}\n\n.dsh-exercise-demo-phases span::after {\n  content: '';\n  position: absolute;\n  inset: 0;\n  border: 1px solid var(--dsw-alias-border-selected, Highlight);\n  border-radius: 5px;\n  opacity: 0;\n}\n\n.dsh-exercise-demo[data-playing='true'] .dsh-exercise-demo-phases span::after {\n  animation: dsh-exercise-phase-up 4s steps(1, end) 3;\n}\n\n.dsh-exercise-demo[data-playing='true'] .dsh-exercise-demo-phases span:nth-child(2)::after {\n  animation-name: dsh-exercise-phase-back;\n}\n\n.dsh-exercise-demo[data-playing='true'] .dsh-exercise-demo-phases span:nth-child(3)::after {\n  animation-name: dsh-exercise-phase-down;\n}\n\n@keyframes dsh-exercise-roll {\n  0%, 100% { transform: translate(0, 0); }\n  16% { transform: translate(-3px, -6px); }\n  33% { transform: translate(1px, -10px); }\n  66% { transform: translate(10px, -4px); }\n  87% { transform: translate(4px, 3px); }\n}\n\n@keyframes dsh-exercise-phase-up {\n  0% { opacity: 1; }\n  33%, 100% { opacity: 0; }\n}\n\n@keyframes dsh-exercise-phase-back {\n  0%, 66%, 100% { opacity: 0; }\n  33% { opacity: 1; }\n}\n\n@keyframes dsh-exercise-phase-down {\n  0%, 100% { opacity: 0; }\n  66% { opacity: 1; }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .dsh-exercise-demo[data-playing='true'] .dsh-exercise-avatar-arm {\n    animation-timing-function: steps(1, end);\n    animation-name: dsh-exercise-roll-stepped;\n  }\n\n  @keyframes dsh-exercise-roll-stepped {\n    0% { transform: translate(1px, -10px); }\n    33% { transform: translate(10px, -4px); }\n    66% { transform: translate(0, 0); }\n  }\n}\n\n.dsh-exercise-notice {\n  position: absolute;\n  inset-block-start: var(--dsh-frame-overlay-top, 16px);\n  inset-inline-end: 16px;\n  z-index: 1;\n  width: min(342px, calc(100% - 32px));\n  padding: 12px;\n  display: grid;\n  gap: 10px;\n  border: 1px solid var(--dsw-alias-border-l3, ButtonBorder);\n  border-radius: 12px;\n  background: var(--dsw-alias-bg-layer-2, Canvas);\n  box-shadow: var(--dsw-elevation-panel, none);\n  pointer-events: auto;\n}\n\n.dsh-exercise-notice-title {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n}\n\n.dsh-exercise-notice .dsh-exercise-clock {\n  width: 30px;\n  height: 30px;\n  border-radius: 8px;\n}\n";

// locale/zh.json
var zh_default = {
  meta: {
    title: "\u5DE5\u4F4D\u6D3B\u52A8",
    description: "\u5728\u4F1A\u8BDD\u53F3\u4FA7\u680F\u6253\u5F00\u300C\u5DE5\u4F4D\u6D3B\u52A8\u300D\uFF0C\u70B9\u300C\u73B0\u5728\u6D3B\u52A8\u300D\u968F\u673A\u5F00\u59CB\u4E00\u9879\uFF0C\u4E5F\u53EF\u5728\u300C\u5168\u90E8\u6D3B\u52A8\u300D\u91CC\u4EFB\u9009\u4E00\u9879\u3002\u8DDF\u7EC3\u4F1A\u4FDD\u7559\u5F53\u524D\u6D3B\u52A8\u76F4\u81F3\u5B8C\u6210\u6216\u7ED3\u675F\u3002\u53EF\u4E3A\u5DE5\u4F5C\u65F6\u6BB5\u5F00\u542F\u9759\u97F3\u63D0\u9192\uFF0C\u5EF6\u540E\u540C\u4E00\u6761\u63D0\u9192\u4F1A\u4FDD\u7559\u62BD\u4E2D\u7684\u6D3B\u52A8\u3002\u63D0\u9192\u521D\u59CB\u5173\u95ED\uFF0C\u81EA\u52A8\u63D0\u9192\u9700\u8981\u672C\u673A\u6D4F\u89C8\u5668\u5B58\u50A8\u548C Web Locks\u3002"
  }
};

// locale/en.json
var en_default = {
  meta: {
    title: "Desk breaks",
    description: "Open Desk breaks in the conversation\u2019s right sidebar. Choose Take a break now for a random activity or pick one under All activities. The current activity stays open until you finish or end it. Enable quiet reminders for your work hours. Snoozing keeps the activity picked for that reminder. Reminders are off by default and require browser storage and Web Locks."
  }
};

// client.js
var ID = "dsh-side-exercise";
var KIND = "side-exercise";
var NS = "sideExercise";
var TAB_SLOT = "sidebar.right.pane.tab";
var OVERLAY_SLOT = "shell.overlay";
var DEBUG_API = "dshSideExerciseDebug";
var messages = {
  zh: {
    ...panelMessages.zh,
    ...activityMessages.zh,
    ...zh_default.meta,
    guideDescription: "\u77ED\u8D70\u6216\u8DDF\u505A\u5DE5\u4F4D\u52A8\u4F5C",
    noLocks: "\u6B64\u9875\u9762\u6CA1\u6709 Web Locks\uFF0C\u81EA\u52A8\u63D0\u9192\u5DF2\u505C\u7528\u3002\u624B\u52A8\u6D3B\u52A8\u53EF\u7528\uFF0C\u591A\u7A97\u540C\u65F6\u64CD\u4F5C\u53EF\u80FD\u8986\u76D6\u5F7C\u6B64\u7684\u66F4\u6539\u3002",
    lockFailed: "\u65E0\u6CD5\u53D6\u5F97\u8DE8\u7A97\u53E3\u9501\uFF0C\u81EA\u52A8\u63D0\u9192\u5DF2\u505C\u7528\u3002\u624B\u52A8\u6D3B\u52A8\u53EF\u7528\uFF0C\u591A\u7A97\u540C\u65F6\u64CD\u4F5C\u53EF\u80FD\u8986\u76D6\u5F7C\u6B64\u7684\u66F4\u6539\u3002",
    memoryOnly: "\u6B64\u9875\u9762\u65E0\u6CD5\u4FDD\u5B58\u672C\u673A\u72B6\u6001\uFF0C\u81EA\u52A8\u63D0\u9192\u5DF2\u505C\u7528\u3002\u624B\u52A8\u6D3B\u52A8\u53EA\u5728\u5F53\u524D\u9875\u9762\u6709\u6548\u3002"
  },
  en: {
    ...panelMessages.en,
    ...activityMessages.en,
    ...en_default.meta,
    guideDescription: "Take a short walk or follow a desk exercise",
    noLocks: "Web Locks are unavailable, so automatic reminders are disabled. You can still take a break manually. Changes made in different windows at the same time may overwrite one another.",
    lockFailed: "The shared lock failed, so automatic reminders are disabled. You can still take a break manually. Changes made in different windows at the same time may overwrite one another.",
    memoryOnly: "Local storage is unavailable, so automatic reminders are disabled. Manual breaks are kept only on this page."
  }
};
var inject = ["slots", "locale", "sidebarRight", "sidebarRightTabs"];
function GuideIcon({ size = 20, className }) {
  return (0, import_react4.createElement)("svg", {
    width: size,
    height: size,
    viewBox: "0 0 36 36",
    className,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true
  }, (0, import_react4.createElement)("circle", { cx: 21, cy: 9, r: 2.4 }), (0, import_react4.createElement)("path", { d: "m11 18 4-4 4 1 4 5h4m-8-5-3 8-5 5m5-5 5 3 2 4" }));
}
function apply(ctx) {
  const { mounted } = ctx.sidebarRight;
  let runtime;
  ctx.effect(() => {
    runtime = createBrowserState(window, mounted);
    return runtime.dispose;
  }, `${ID}: browser state`);
  ctx.effect(() => {
    const debug = Object.freeze({
      status: runtime.status,
      setMinuteInterval(enabled) {
        if (typeof enabled !== "boolean") throw new TypeError("Pass true or false");
        return runtime.dispatch({ type: "debugInterval", enabled });
      }
    });
    window[DEBUG_API] = debug;
    return () => {
      if (window[DEBUG_API] === debug) delete window[DEBUG_API];
    };
  }, `${ID}: developer console`);
  ctx.effect(() => ctx.locale.register(NS, messages), `${ID}: dictionaries`);
  const translate = ctx.locale.bind(NS);
  function ActivityPanel({ t }) {
    const { view, now, mode } = (0, import_react4.useSyncExternalStore)(runtime.subscribe, runtime.getSnapshot);
    return (0, import_react4.createElement)(Panel, {
      view,
      now,
      dispatch: runtime.dispatch,
      t,
      language: ctx.locale.getSnapshot().active,
      coordinationMessage: mode === "ready" ? void 0 : t(mode)
    });
  }
  function ReminderOverlay({ t }) {
    (0, import_react4.useEffect)(runtime.mountOverlay, []);
    const { view, now, session, showNotice } = (0, import_react4.useSyncExternalStore)(runtime.subscribe, runtime.getSnapshot);
    let reminder = null;
    let announcement = "";
    if (showNotice && view.notice) {
      const { id, card } = view.notice;
      announcement = t(`activity-${card}-prompt`);
      reminder = (0, import_react4.createElement)(Reminder, {
        key: id,
        view,
        now,
        t,
        language: ctx.locale.getSnapshot().active,
        dispatch: (action) => runtime.respond({ ...action, id }, id, session),
        onStart: () => runtime.respond({ type: "start", id }, id, session, () => ctx.sidebarRight.openTab(KIND))
      });
    }
    return (0, import_react4.createElement)(
      import_react4.Fragment,
      null,
      (0, import_react4.createElement)("style", null, `${styles_default}
${cover_art_default}`),
      (0, import_react4.createElement)("span", {
        role: "status",
        style: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }
      }, announcement),
      reminder
    );
  }
  ctx.effect(() => ctx.sidebarRightTabs.register({
    id: ID,
    kind: KIND,
    priority: "extension",
    title: () => translate("title"),
    guide: [{
      id: "activity",
      order: 45,
      title: () => translate("title"),
      description: () => translate("guideDescription"),
      icon: GuideIcon
    }]
  }), `${ID}: tab type`);
  ctx.effect(() => ctx.slots.inject(TAB_SLOT, () => ctx.slots.register({
    name: TAB_SLOT,
    key: ID,
    locale: NS
  }, ActivityPanel)), `${ID}: right sidebar tab`);
  ctx.effect(() => ctx.slots.inject(OVERLAY_SLOT, () => ctx.slots.register({
    name: OVERLAY_SLOT,
    id: `${ID}.reminder`,
    locale: NS
  }, ReminderOverlay)), `${ID}: reminder overlay`);
}
  return module.exports;
} });
