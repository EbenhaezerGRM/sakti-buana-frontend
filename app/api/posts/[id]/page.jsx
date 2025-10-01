import dbConnect from "@/lib/mongodb";
import Post from "@/models/Post";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
    const { id } = params;
    await dbConnect();
    const post = await Post.findOne({ _id: id });
    return NextResponse.json({ post }, { status: 200 });
}