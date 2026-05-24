export default function BookPage() {
  return (
    <main style={{padding: "40px"}}>
      <h1>الرحيق المختوم</h1>

      <img
        src="/books/rahiq/cover.jpg"
        width="250"
      />

      <p>بحث في السيرة النبوية.</p>

      <audio controls>
        <source src="/books/rahiq/intro.mp3" />
      </audio>

      <br /><br />

      <a href="/books/rahiq/sample.pdf" target="_blank">
        قراءة عينة PDF
      </a>
    </main>
  );
}
