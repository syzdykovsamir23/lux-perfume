import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Plus } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Perfume } from '../types/perfume';
import AdminPerfumeList from '../components/AdminPerfumeList';
import AdminPerfumeForm from '../components/AdminPerfumeForm';
import Logo from '../components/Logo';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [perfumes, setPerfumes] = useState<Perfume[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingPerfume, setEditingPerfume] = useState<Perfume | null>(null);
  const [userEmail, setUserEmail] = useState<string>('');

  // Check auth and fetch perfumes
  useEffect(() => {
    const checkAuth = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        navigate('/admin/login');
        return;
      }

      setUserEmail(session.user.email || '');
      await fetchPerfumes();
    };

    checkAuth();
  }, [navigate]);

  const fetchPerfumes = async () => {
    try {
      const { data, error } = await supabase
        .from('perfumes')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPerfumes(data || []);
    } catch (error) {
      console.error('Error fetching perfumes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/admin/login');
  };

  const handleAdd = () => {
    setEditingPerfume(null);
    setShowForm(true);
  };

  const handleEdit = (perfume: Perfume) => {
    setEditingPerfume(perfume);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    try {
      const { error } = await supabase.from('perfumes').delete().eq('id', id);

      if (error) throw error;

      setPerfumes(perfumes.filter((p) => p.id !== id));
    } catch (error) {
      console.error('Error deleting perfume:', error);
      alert('Ошибка удаления. Проверьте RLS-политики Supabase.');
    }
  };

  const handleSubmit = async (data: Omit<Perfume, 'id' | 'created_at'>) => {
    try {
      if (editingPerfume) {
        // Update
        const { error } = await supabase
          .from('perfumes')
          .update(data)
          .eq('id', editingPerfume.id);

        if (error) throw error;

        setPerfumes(
          perfumes.map((p) =>
            p.id === editingPerfume.id ? { ...p, ...data } : p
          )
        );
      } else {
        // Insert
        const { data: newData, error } = await supabase
          .from('perfumes')
          .insert([data])
          .select()
          .single();

        if (error) throw error;

        setPerfumes([newData, ...perfumes]);
      }

      setShowForm(false);
      setEditingPerfume(null);
    } catch (error) {
      console.error('Error saving perfume:', error);
      alert('Ошибка сохранения. Проверьте RLS-политики Supabase.');
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingPerfume(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-line border-t-ink rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <header className="bg-surface-soft border-b border-line">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Logo size="sm" />
              <div className="hidden sm:block">
                <p className="text-sm text-ink-muted">
                  Вошли как: <span className="text-ink font-medium">{userEmail}</span>
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-sm text-ink-muted hover:text-ink bg-surface hover:bg-line/50 transition-all duration-200 rounded-full"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">Выйти</span>
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        {/* Title and Add button */}
        <div className="flex items-center justify-between mb-10">
          <h1 className="heading-display text-3xl md:text-4xl text-ink">
            Управление парфюмами
          </h1>
          <button
            onClick={handleAdd}
            className="flex items-center gap-2 px-6 py-3 bg-ink text-inverse-text text-sm font-medium tracking-wide rounded-full hover:bg-ink/90 transition-all duration-300"
          >
            <Plus size={18} />
            Добавить парфюм
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <div className="bg-surface-soft border border-line p-6">
            <p className="text-sm text-ink-muted mb-1">Всего парфюмов</p>
            <p className="heading-display text-3xl text-ink">{perfumes.length}</p>
          </div>
          <div className="bg-surface-soft border border-line p-6">
            <p className="text-sm text-ink-muted mb-1">Мужские</p>
            <p className="heading-display text-3xl text-ink">
              {perfumes.filter((p) => p.gender === 'male').length}
            </p>
          </div>
          <div className="bg-surface-soft border border-line p-6">
            <p className="text-sm text-ink-muted mb-1">Женские</p>
            <p className="heading-display text-3xl text-ink">
              {perfumes.filter((p) => p.gender === 'female').length}
            </p>
          </div>
        </div>

        {/* Perfume list */}
        <AdminPerfumeList
          perfumes={perfumes}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </main>

      {/* Form modal */}
      {showForm && (
        <AdminPerfumeForm
          perfume={editingPerfume}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
};

export default AdminDashboard;
