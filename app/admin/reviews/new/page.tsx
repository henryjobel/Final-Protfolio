import ReviewForm from "../ReviewForm";

export default function NewReview() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#e4ded7]">New Review</h1>
        <p className="text-[#e4ded7]/50 mt-1">Add a client testimonial</p>
      </div>
      <div className="bg-[#1a1d27] border border-[#2a2d3a] rounded-2xl p-8">
        <ReviewForm mode="new" />
      </div>
    </div>
  );
}
