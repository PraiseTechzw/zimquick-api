"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateOtp = exports.hashToken = void 0;
const crypto_1 = __importDefault(require("crypto"));
const hashToken = (value) => crypto_1.default.createHash("sha256").update(value).digest("hex");
exports.hashToken = hashToken;
const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();
exports.generateOtp = generateOtp;
