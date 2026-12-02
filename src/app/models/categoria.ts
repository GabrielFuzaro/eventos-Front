export interface Categoria {
    id: number;
    nome: string;
    ativa?: boolean;
}

// Categoria é metadado informativo: usa badge discreto na paleta Plateia
export function corCategoria(categoriaId?: number | null): string {
    return categoriaId
        ? 'border border-brand-border bg-brand-soft text-brand-hover'
        : 'border border-line bg-subtle text-muted';
}
