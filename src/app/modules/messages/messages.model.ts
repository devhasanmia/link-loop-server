import { Schema, Types, model } from "mongoose";

interface IMessage {
    sender: Types.ObjectId;
    receiver: Types.ObjectId;
    message: string;
}

const messageSchema = new Schema<IMessage>({
    sender: { type: Schema.Types.ObjectId, ref: "User", required: true },
    receiver: { type: Schema.Types.ObjectId, ref: "User", required: true },
    message: { type: String, required: true }
}, {
    timestamps: true
});

const Message = model<IMessage>("Message", messageSchema);
export default Message;
