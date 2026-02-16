import React from 'react';
import { Link } from 'react-router-dom';
import { materiData } from '../data/materiData';
import Card from '../components/ui/Card';
import { BookOpen } from 'lucide-react';

const MateriIndex = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800">Daftar Materi Tajwid</h1>
          <p className="mt-4 text-lg text-gray-600">
            Pilih salah satu materi di bawah ini untuk mulai belajar.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {materiData.map((materi) => (
            <Link to={`/materi/${materi.slug}`} key={materi.id}>
              <Card className="h-full flex flex-col">
                <div className="flex-grow">
                  <BookOpen className="w-8 h-8 mb-4 text-green-600" />
                  <h2 className="text-xl font-bold text-gray-800">{materi.title}</h2>
                </div>
                <div className="mt-4">
                  <span className="font-semibold text-green-600">
                    Mulai Belajar &rarr;
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MateriIndex;
