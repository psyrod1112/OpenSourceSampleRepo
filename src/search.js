const books = [
  { "id": 1, "title": "Clean Code", "author": "Robert C. Martin", "genre": "프로그래밍" },
  { "id": 2, "title": "The Pragmatic Programmer", "author": "David Thomas", "genre": "프로그래밍" },
  { "id": 3, "title": "해리포터와 마법사의 돌", "author": "J.K. 롤링", "genre": "소설" },
  { "id": 4, "title": "어린 왕자", "author": "생텍쥐페리", "genre": "소설" },
  { "id": 5, "title": "코스모스", "author": "칼 세이건", "genre": "과학" }
];

function searchBooks() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const genre = document.getElementById('genreFilter').value;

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
