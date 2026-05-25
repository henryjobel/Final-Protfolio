import mongoose, { Schema } from "mongoose";

const SettingsSchema = new Schema({
  data: { type: Schema.Types.Mixed, required: true },
});

let SettingsModel: any;
if (mongoose.models["Settings"]) {
  SettingsModel = mongoose.models["Settings"];
} else {
  // @ts-ignore
  SettingsModel = mongoose.model("Settings", SettingsSchema);
}

export default SettingsModel;
