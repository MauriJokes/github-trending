export interface Owner {
    login: string;
    avatar_url: string;
    html_url: string;
}

export interface Repo {
    id: number;
    name: string;
    html_url: string;
    description: string;
    stargazers_count: number;
    owner: Owner;
    language: string | null;
}
