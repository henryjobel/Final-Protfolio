import ReviewForm from "../ReviewForm";
import { getReviews } from "@/lib/db";

type Props = { params: { id: string } };

export default async function EditReview({ params }: Props) {
  const reviews = await getReviews();
  const review = reviews.find((r) => r.id === params.id);

  if (!review) {
    return <div className="text-red-400 text-center py-20">Review not found.</div>;
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#e4ded7]">Edit Review</h1>
        <p className="text-[#e4ded7]/50 mt-1">{review.name}</p>
      </div>
      <div className="bg-[#1a1d27] border border-[#2a2d3a] rounded-2xl p-8">
        <ReviewForm mode="edit" initial={{ ...review, id: params.id }} />
      </div>
    </div>
  );
}
