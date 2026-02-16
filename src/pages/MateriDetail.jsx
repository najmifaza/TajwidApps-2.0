import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { materiData } from '../data/materiData';
import { ChevronRight, Home as HomeIcon } from 'lucide-react';

const MateriDetail = () => {
  const { slug } = useParams();
  const materi = materiData.find((m) => m.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!materi) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold">Materi tidak ditemukan</h1>
        <Link to="/materi" className="text-green-600 mt-4 inline-block">
          &larr; Kembali ke daftar materi
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-12">

        {/* Breadcrumbs */}
        <nav className="flex items-center text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-green-600 flex items-center">
            <HomeIcon size={14} className="mr-1.5"/> Home
          </Link>
          <ChevronRight size={16} className="mx-1" />
          <Link to="/materi" className="hover:text-green-600">
            Materi Tajwid
          </Link>
          <ChevronRight size={16} className="mx-1" />
          <span className="font-semibold text-gray-700">{materi.title}</span>
        </nav>

        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 text-center">
            {materi.title}
          </h1>

          <div
            className="prose lg:prose-xl max-w-none"
            dangerouslySetInnerHTML={{ __html: materi.content }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default MateriDetail;
