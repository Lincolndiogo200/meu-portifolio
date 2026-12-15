import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { PreferencesProvider } from '../context/PreferencesContext';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { ExperienceTimeline } from '../components/sections/ExperienceTimeline';
import { ContactFooter } from '../components/layout/ContactFooter';

describe('ProjectsSection', () => {
  it('renders skeleton shimmer cards while loading', () => {
    render(
      <PreferencesProvider>
        <ProjectsSection
          isLoading={true}
          activeCategory="all"
          activeSkill={null}
          onSelectCategory={vi.fn()}
          onClearSkill={vi.fn()}
          onResetAll={vi.fn()}
        />
      </PreferencesProvider>
    );

    expect(screen.getAllByTestId('project-skeleton-card').length).toBeGreaterThanOrEqual(3);
  });

  it('filters projects by category and skill tag and opens accessible detail modal', () => {
    const onClearSkill = vi.fn();

    const { rerender } = render(
      <PreferencesProvider>
        <ProjectsSection
          isLoading={false}
          activeCategory="ai-data"
          activeSkill={null}
          onSelectCategory={vi.fn()}
          onClearSkill={onClearSkill}
          onResetAll={vi.fn()}
        />
      </PreferencesProvider>
    );

    expect(
      screen.getByText(/Plataforma White-Label & AI Backoffice Chatbot/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Trickle — Controle Financeiro Pessoal/i)).toBeInTheDocument();
    expect(
      screen.queryByText(/AquaProduce — Plataforma Institucional/i)
    ).not.toBeInTheDocument();

    // Open project modal
    fireEvent.click(screen.getByText(/Plataforma White-Label & AI Backoffice Chatbot/i));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(/Principais Entregas & Arquitetura/i)).toBeInTheDocument();

    // Escape closes modal
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // Own products show their status, explanation, live link and demo video
    fireEvent.click(screen.getByText(/Trickle — Controle Financeiro Pessoal/i));
    expect(screen.getByRole('dialog')).toHaveTextContent('Open Finance');
    expect(screen.getByTestId('project-video')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });

    // Rerender with activeSkill = 'C#'
    rerender(
      <PreferencesProvider>
        <ProjectsSection
          isLoading={false}
          activeCategory="all"
          activeSkill="C#"
          onSelectCategory={vi.fn()}
          onClearSkill={onClearSkill}
          onResetAll={vi.fn()}
        />
      </PreferencesProvider>
    );

    expect(
      screen.getByText(/Sistema Corporativo de Gestão Educacional & KPIs/i)
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Limpar filtro/i }));
    expect(onClearSkill).toHaveBeenCalledTimes(1);
  });
});

describe('ExperienceTimeline & ContactFooter', () => {
  it('renders all CV work experiences, education entries, and contact redirects', async () => {
    render(
      <PreferencesProvider>
        <ExperienceTimeline />
        <ContactFooter />
      </PreferencesProvider>
    );

    expect(screen.getByText('Single Software')).toBeInTheDocument();
    expect(screen.getByText('SMN Tecnologia da Informação')).toBeInTheDocument();
    expect(screen.getByText('AquaProduce')).toBeInTheDocument();
    expect(screen.getByText('Unifacisa Centro Universitário')).toBeInTheDocument();
    expect(screen.queryByText(/CRA/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Construído com React, TypeScript & Tailwind CSS/i)).not.toBeInTheDocument();
    expect(
      screen.getByText('Universidade Federal de Campina Grande (UFCG)')
    ).toBeInTheDocument();

    const whatsappLink = screen.getByRole('link', { name: /WhatsApp/i });
    expect(whatsappLink).toHaveAttribute('href', 'https://wa.me/5583999927369');

    const linkedinLink = screen.getByRole('link', { name: /LinkedIn/i });
    expect(linkedinLink).toHaveAttribute('href', 'https://www.linkedin.com/in/lincoln-diogo-973801323/');
    expect(linkedinLink).toHaveAttribute('target', '_blank');

    const githubLink = screen.getByRole('link', { name: /GitHub/i });
    expect(githubLink).toHaveAttribute('href', 'https://github.com/Lincolndiogo200');
    expect(githubLink).toHaveAttribute('target', '_blank');

    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, {
      clipboard: { writeText },
    });

    const emailButton = screen.getByTestId('contact-copy-email-button');
    expect(emailButton).toBeInTheDocument();
    expect(emailButton).toHaveTextContent('dev.lincoln.diogo@gmail.com');

    fireEvent.click(emailButton);

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith('dev.lincoln.diogo@gmail.com');
      expect(screen.getByText(/E-mail copiado!/i)).toBeInTheDocument();
    });

    const cvLink = screen.getByRole('link', { name: /Baixar CV|Download CV/i });
    expect(cvLink).toHaveAttribute('href', expect.stringContaining('.pdf'));
  });
});

describe('Real products', () => {
  it('lists MoveFácil, Agendê and Trickle first, with a live link for AquaProduce', () => {
    render(
      <PreferencesProvider>
        <ProjectsSection
          isLoading={false}
          activeCategory="all"
          activeSkill={null}
          onSelectCategory={vi.fn()}
          onClearSkill={vi.fn()}
          onResetAll={vi.fn()}
        />
      </PreferencesProvider>
    );

    const titles = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
    expect(titles.slice(0, 3)).toEqual([
      'MoveFácil — Gestão de Encomendas Intermunicipais',
      'Agendê — SaaS de Agendamentos White-Label',
      'Trickle — Controle Financeiro Pessoal',
    ]);
    expect(screen.getByText('Em uso por clientes reais')).toBeInTheDocument();
    expect(screen.queryByText(/Planify|Monte Carlo|Meu Funcionário/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByText(/MoveFácil — Gestão de Encomendas/i));
    expect(screen.queryByRole('link', { name: /Abrir o site/i })).not.toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });

    fireEvent.click(screen.getByText(/AquaProduce — Plataforma Institucional/i));
    expect(screen.getByRole('link', { name: /Abrir o site/i })).toHaveAttribute(
      'href',
      'https://aquaproduce.com.br/'
    );
  });
});

describe('getVideoEmbedUrl', () => {
  it('turns share links into embeds and leaves local files alone', async () => {
    const { getVideoEmbedUrl } = await import('../components/ui/ProjectVideo');
    expect(getVideoEmbedUrl('https://youtu.be/abc123XYZ')).toBe(
      'https://www.youtube-nocookie.com/embed/abc123XYZ?rel=0'
    );
    expect(getVideoEmbedUrl('https://www.loom.com/share/0f1e2d')).toBe(
      'https://www.loom.com/embed/0f1e2d'
    );
    expect(getVideoEmbedUrl('videos/movefacil.mp4')).toBeNull();
  });
});

describe('Spoken languages', () => {
  it('shows English as a CEFR level with a proportional bar', async () => {
    const { spokenLanguages } = await import('../data/portfolioData');
    const english = spokenLanguages.find((l) => l.id === 'en');
    expect(english?.cefr).toBe('B2');
    expect(english?.level.pt).toBe('B2 · Intermediário avançado');
    expect(english?.level.en).toBe('B2 · Upper Intermediate');
    expect(english?.percentage).toBe(67);
  });
});
