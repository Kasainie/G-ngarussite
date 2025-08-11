import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { BookOpen, Search, Filter } from "lucide-react";

const Bookshop = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Fiction", "Non-Fiction", "Academic", "Children's", "Business"];

  const books = [
    { id: 1, title: "Business Strategy Guide", author: "John Smith", price: "KSh 1,200", category: "Business" },
    { id: 2, title: "Digital Marketing Essentials", author: "Sarah Johnson", price: "KSh 1,500", category: "Business" },
    { id: 3, title: "Financial Management", author: "Mike Wilson", price: "KSh 1,800", category: "Business" },
    { id: 4, title: "The Great Adventure", author: "Emily Davis", price: "KSh 900", category: "Fiction" },
    { id: 5, title: "Science Fundamentals", author: "Dr. Robert Brown", price: "KSh 2,200", category: "Academic" },
    { id: 6, title: "Children's Story Collection", author: "Mary Thompson", price: "KSh 650", category: "Children's" },
    { id: 7, title: "Modern History", author: "Prof. James Lee", price: "KSh 1,950", category: "Non-Fiction" },
    { id: 8, title: "Creative Writing Workshop", author: "Lisa Anderson", price: "KSh 1,100", category: "Non-Fiction" },
    { id: 9, title: "Mathematics for Everyone", author: "Dr. Susan Clark", price: "KSh 1,750", category: "Academic" }
  ];

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Our Bookshop</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our extensive collection of books across various categories. From academic texts to fiction and business guides.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              type="text"
              placeholder="Search books by title or author..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="text-sm"
              >
                <Filter className="w-4 h-4 mr-1" />
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredBooks.map((book) => (
            <Card key={book.id} className="hover:shadow-lg transition-shadow bg-card-gradient border-0">
              <CardHeader className="p-0">
                <div className="aspect-[3/4] bg-muted rounded-t-lg flex items-center justify-center">
                  <BookOpen className="w-16 h-16 text-muted-foreground" />
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <CardTitle className="text-lg font-semibold mb-2 line-clamp-2">{book.title}</CardTitle>
                <p className="text-muted-foreground mb-2">by {book.author}</p>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm bg-secondary text-secondary-foreground px-2 py-1 rounded">
                    {book.category}
                  </span>
                  <span className="text-lg font-bold text-primary">{book.price}</span>
                </div>
                <div className="space-y-2">
                  <Button size="sm" className="w-full">
                    Check Availability
                  </Button>
                  <Button size="sm" variant="outline" className="w-full">
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredBooks.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No books found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search terms or category filter.
            </p>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 text-center bg-section-gradient rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-4">Can't find what you're looking for?</h2>
          <p className="text-muted-foreground mb-6">
            Contact us and we'll help you find the perfect book or order it specially for you.
          </p>
          <Button size="lg" asChild>
            <a href="/contact">Contact Us</a>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Bookshop;