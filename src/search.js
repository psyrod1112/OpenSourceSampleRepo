// 책 데이터를 fetch하여 검색하는 함수
async function searchBooks() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const genre = document.getElementById('genreFilter').value;
  const response = await fetch('../data/books.json');
  const books = await response.json();

  const filtered = books.filter(book => {
    const matchQuery =
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query);
    const matchGenre = genre === 'all' || book.genre === genre;
    return matchQuery && matchGenre;
  });

  displayResults(filtered);
}

function displayResults(books) {
  const container = document.getElementById('results');
  if (books.length === 0) {
    container.innerHTML = '<p>검색 결과가 없습니다.</p>';
    return;
  }
  container.innerHTML = books.map(book => `
    <div class="book-card">
      <strong>${book.title}</strong><br>
      저자: ${book.author} | 장르: ${book.genre}
    </div>
  `).join('');
}
