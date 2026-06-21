type ResultcardProps = {
  shortenedUrl: string;
};

export default function Resultcard({
  shortenedUrl,
}: ResultcardProps) {
  return (
    <div className="mt-6 border rounded-xl p-4 w-96 shadow-lg bg-blue-200">
      <p className="font-bold">Your Shortened URL:</p>
      <p>{shortenedUrl}</p>
    </div>
  );
}