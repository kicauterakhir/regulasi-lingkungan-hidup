import React, { useState, useMemo, useEffect } from 'react';
import { Regulation } from './types';
import { REGULATIONS, CATEGORIES } from './constants';
import { SearchIcon, ArrowLeftIcon } from './components/icons';

const LAST_ACCESSED_KEY = 'lastAccessedRegulations';
const MAX_LAST_ACCESSED = 3;

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [viewingRegulation, setViewingRegulation] = useState<Regulation | null>(null);
  const [lastAccessed, setLastAccessed] = useState<Regulation[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(LAST_ACCESSED_KEY);
      if (stored) {
        setLastAccessed(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Failed to parse last accessed regulations from localStorage", error);
    }
  }, []);

  const handleRegulationClick = (regulation: Regulation) => {
    const updatedLastAccessed = [
      regulation,
      ...lastAccessed.filter(r => r.nama !== regulation.nama)
    ].slice(0, MAX_LAST_ACCESSED);
    
    setLastAccessed(updatedLastAccessed);
    try {
        localStorage.setItem(LAST_ACCESSED_KEY, JSON.stringify(updatedLastAccessed));
    } catch (error) {
        console.error("Failed to save last accessed regulations to localStorage", error);
    }
    setViewingRegulation(regulation);
  };

  return (
    <div className="min-h-screen bg-sand font-sans text-gray-800">
      <div className="container mx-auto max-w-5xl p-4">
        {!selectedCategory ? (
          <HomePage 
            onCategoryClick={setSelectedCategory} 
            lastAccessed={lastAccessed}
            onRegulationClick={handleRegulationClick}
          />
        ) : (
          <CategoryPage
            category={selectedCategory}
            onBack={() => setSelectedCategory(null)}
            onRegulationClick={handleRegulationClick}
          />
        )}
      </div>
      {viewingRegulation && (
        <PdfViewerPage 
          regulation={viewingRegulation}
          onBack={() => setViewingRegulation(null)}
        />
      )}
    </div>
  );
};

const Header: React.FC = () => (
  <header className="text-center mb-8 pt-4">
    <h1 className="text-4xl font-bold text-forest-green">Database Regulasi Lingkungan</h1>
    <p className="text-gray-600 mt-2 text-lg">Akses cepat peraturan untuk Pengawas Lingkungan Hidup.</p>
  </header>
);

const PdfViewerPage: React.FC<{
  regulation: Regulation;
  onBack: () => void;
}> = ({ regulation, onBack }) => {
  const getEmbeddableGoogleDriveLink = (url: string): string => {
    const regex = /drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/;
    const match = url.match(regex);
    if (match && match[1]) {
      const fileId = match[1];
      return `https://drive.google.com/file/d/${fileId}/preview`;
    }
    return url;
  };

  const embedUrl = getEmbeddableGoogleDriveLink(regulation.link);

  return (
    <div className="fixed inset-0 bg-sand z-50 flex flex-col">
      <header className="flex items-center p-4 bg-white shadow-md flex-shrink-0">
        <button onClick={onBack} className="p-2 mr-4 rounded-full hover:bg-gray-200 transition-colors" aria-label="Kembali">
          <ArrowLeftIcon className="w-6 h-6 text-gray-600"/>
        </button>
        <h1 className="text-xl font-bold text-forest-green truncate" title={regulation.nama}>
          {regulation.nama}
        </h1>
      </header>
      <div className="flex-grow bg-gray-300">
        <iframe
          src={embedUrl}
          title={regulation.nama}
          className="w-full h-full border-none"
        />
      </div>
    </div>
  );
};


const HomePage: React.FC<{
  onCategoryClick: (category: string) => void;
  lastAccessed: Regulation[];
  onRegulationClick: (regulation: Regulation) => void;
}> = ({ onCategoryClick, lastAccessed, onRegulationClick }) => (
  <>
    <Header />
    {lastAccessed.length > 0 && (
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-gray-700 mb-4">Terakhir Diakses</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lastAccessed.map((reg) => (
            <RegulationCard key={reg.nama} regulation={reg} onClick={onRegulationClick} />
          ))}
        </div>
      </section>
    )}
    <section>
      <h2 className="text-2xl font-bold text-gray-700 mb-4">Kategori Peraturan</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {CATEGORIES.map(cat => (
          <CategoryCard key={cat.name} category={cat} onClick={() => onCategoryClick(cat.name)} />
        ))}
      </div>
    </section>
  </>
);

const CategoryPage: React.FC<{
  category: string;
  onBack: () => void;
  onRegulationClick: (regulation: Regulation) => void;
}> = ({ category, onBack, onRegulationClick }) => {
  const [query, setQuery] = useState('');

  const regulationsForCategory = useMemo(() => 
    REGULATIONS.filter(reg => reg.kategori === category), 
    [category]
  );
  
  const filteredRegulations = useMemo(() => {
    if (!query.trim()) {
      return regulationsForCategory;
    }
    const lowercasedQuery = query.toLowerCase();
    return regulationsForCategory.filter(reg =>
      reg.nama.toLowerCase().includes(lowercasedQuery) ||
      reg.deskripsi.toLowerCase().includes(lowercasedQuery)
    );
  }, [query, regulationsForCategory]);

  return (
    <div>
      <header className="flex items-center mb-6 pt-4">
        <button onClick={onBack} className="p-2 mr-4 rounded-full hover:bg-gray-200 transition-colors" aria-label="Kembali">
          <ArrowLeftIcon className="w-6 h-6 text-gray-600"/>
        </button>
        <h1 className="text-3xl font-bold text-forest-green">{category}</h1>
      </header>
      <SearchBar query={query} setQuery={setQuery} />
      <RegulationGrid regulations={filteredRegulations} onRegulationClick={onRegulationClick} />
    </div>
  );
};


const CategoryCard: React.FC<{ 
  category: { name: string, icon: React.FC<{className?: string}> },
  onClick: () => void 
}> = ({ category, onClick }) => {
    const Icon = category.icon;
    return (
        <button
            onClick={onClick}
            className="group flex flex-col items-center justify-center text-center p-4 bg-white rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 border border-gray-200 transition-all duration-300"
        >
            <div className="mb-3 text-leaf-green group-hover:text-forest-green transition-colors">
                <Icon className="w-10 h-10" />
            </div>
            <span className="font-semibold text-gray-700">{category.name}</span>
        </button>
    );
}

const SearchBar: React.FC<{ query: string; setQuery: (q: string) => void; }> = ({ query, setQuery }) => (
  <div className="relative mb-8 max-w-2xl mx-auto">
    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
      <SearchIcon className="w-5 h-5"/>
    </div>
    <input
      type="text"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Cari dalam kategori ini..."
      className="w-full pl-11 pr-4 py-2.5 border border-gray-300 rounded-full focus:outline-none focus:border-leaf-green focus:ring-1 focus:ring-leaf-green transition-colors"
      aria-label="Cari Peraturan"
    />
  </div>
);

const RegulationGrid: React.FC<{ regulations: Regulation[]; onRegulationClick: (regulation: Regulation) => void; }> = ({ regulations, onRegulationClick }) => (
  <main>
    {regulations.length > 0 ? (
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {regulations.map((reg) => <RegulationCard key={reg.nama} regulation={reg} onClick={onRegulationClick} />)}
       </div>
    ) : (
      <div className="text-center py-16">
        <p className="text-gray-600">Tidak ada peraturan yang cocok dengan pencarian Anda.</p>
      </div>
    )}
  </main>
);

const RegulationCard: React.FC<{ regulation: Regulation; onClick: (regulation: Regulation) => void; }> = ({ regulation, onClick }) => {
  const statusClasses = regulation.status === 'Berlaku' 
    ? 'bg-green-100 text-green-800' 
    : 'bg-red-100 text-red-800';
  
  return (
    <div
      onClick={() => onClick(regulation)}
      className="cursor-pointer group p-6 bg-white rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 border border-gray-200 transition-all duration-300 flex flex-col justify-between h-full"
    >
      <div>
        <div className="flex justify-between items-start mb-3">
          <span className="text-xs font-semibold bg-leaf-green/20 text-forest-green py-1 px-3 rounded-full">{regulation.kategori}</span>
          <span className={`text-xs font-bold py-1 px-3 rounded-full ${statusClasses}`}>
            {regulation.status}
          </span>
        </div>
        <h3 className="font-bold text-lg text-forest-green leading-tight">{regulation.nama}</h3>
        <p className="text-gray-600 text-sm mt-2 font-light">{regulation.deskripsi}</p>
      </div>
      <div className="mt-4 pt-4 border-t border-gray-100 text-right text-sm font-medium text-leaf-green group-hover:text-forest-green transition-all">
        Lihat Dokumen &rarr;
      </div>
    </div>
  );
};

export default App;