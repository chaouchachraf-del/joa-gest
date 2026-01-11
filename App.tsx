
import React, { useState, useEffect, Suspense } from 'react';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { Page, Product, Contact, Document } from './types';
import { initialProducts, initialContacts } from './data/mock';

// Pages
import { Dashboard } from './pages/Dashboard';
import { ProductsPage } from './pages/ProductsPage';
import { ContactsPage } from './pages/ContactsPage';
import { DocumentsPage } from './pages/DocumentsPage';
import { StockPage } from './pages/StockPage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [products, setProducts] = useState<Product[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const initData = () => {
      try {
        const savedProducts = localStorage.getItem('joa_products');
        const savedContacts = localStorage.getItem('joa_contacts');
        const savedDocs = localStorage.getItem('joa_documents');

        setProducts(savedProducts ? JSON.parse(savedProducts) : initialProducts);
        setContacts(savedContacts ? JSON.parse(savedContacts) : initialContacts);
        setDocuments(savedDocs ? JSON.parse(savedDocs) : []);
      } catch (e) {
        console.error("Erreur LocalStorage:", e);
        setProducts(initialProducts);
        setContacts(initialContacts);
        setDocuments([]);
      } finally {
        setIsReady(true);
      }
    };
    initData();
  }, []);

  useEffect(() => {
    if (isReady) {
      try {
        localStorage.setItem('joa_products', JSON.stringify(products));
        localStorage.setItem('joa_contacts', JSON.stringify(contacts));
        localStorage.setItem('joa_documents', JSON.stringify(documents));
      } catch (e) {
        console.error("Erreur sauvegarde LocalStorage:", e);
      }
    }
  }, [products, contacts, documents, isReady]);

  if (!isReady) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const renderContent = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard products={products} documents={documents} />;
      case 'products': return <ProductsPage products={products} setProducts={setProducts} />;
      case 'contacts': return <ContactsPage contacts={contacts} setContacts={setContacts} />;
      case 'documents': return (
        <DocumentsPage 
          documents={documents} 
          setDocuments={setDocuments} 
          products={products} 
          contacts={contacts} 
          setProducts={setProducts} 
        />
      );
      case 'stock': return <StockPage products={products} setProducts={setProducts} />;
      default: return <Dashboard products={products} documents={documents} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      <Sidebar activePage={currentPage} onNavigate={setCurrentPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-6 bg-slate-50">
          <Suspense fallback={
            <div className="flex items-center justify-center h-full">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
            </div>
          }>
            {renderContent()}
          </Suspense>
        </main>
      </div>
    </div>
  );
};

export default App;
