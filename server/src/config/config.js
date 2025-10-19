import { config as conf } from "dotenv"
conf({ path: './.env' })

const _config = {
  DB_URL: process.env.DB_URL,
  PRODUCTON_TYPE: process.env.PRODUCTON_TYPE,
  JWT_TOKEN: process.env.JWT_TOKEN,
  cloud_name: process.env.CLOUD_NAME,
  api_key:process.env.API_KEY,
  api_secret:process.env.API_SECRET,
  // API_KEY:
  //   "AIzaSyCwp47MRmg1WFZA4havmx7HJqnTpTXesBc",
};
const configObj = Object.freeze(_config);
export { configObj };
