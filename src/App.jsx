import { competences, contacts, experiences, formations, identite, langues, profil, projets } from './cv';

const PDF = '/CV_Mouhamadou_Diouf.pdf';

function Lien({ lien: [texte, url] }) {
  return <a href={url}>{texte}</a>;
}

function Entree({ nom, role, lien, texte, points, pile }) {
  return (
    <article>
      <h3>{nom}</h3>
      {role && <p className="role">{role}</p>}
      {texte && <p className="texte">{texte}</p>}
      {points && (
        <ul className="points">
          {points.map((p) => <li key={p}>{p}</li>)}
        </ul>
      )}
      {pile && <p className="pile">{pile}</p>}
      {' '}
      {lien && <p className="url"><Lien lien={lien} /></p>}
    </article>
  );
}

function Section({ titre, children }) {
  return (
    <section>
      <h2>{titre}</h2>
      <div>{children}</div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <header className="entete">
        <div className="page">
          <p className="marque">{identite.marque}</p>
          <h1>{identite.nom}</h1>
          <p className="titre">{identite.titre}</p>
          <p className="accroche">{identite.accroche}</p>
          <p className="pile">{identite.pile}</p>
          <p>{identite.lieu}</p>
          <ul className="contacts">
            {contacts.map(([nom, texte, url]) => (
              <li key={nom}><span>{nom}</span> <a href={url}>{texte}</a></li>
            ))}
          </ul>
          <a className="bouton" href={PDF} download>Télécharger le CV (PDF)</a>
        </div>
      </header>

      <main className="page">
        <Section titre="Profil"><p>{profil}</p></Section>
        <Section titre="Projets">
          {projets.map((p) => <Entree key={p.nom} {...p} />)}
        </Section>
        <Section titre="Expérience">
          {experiences.map((e) => <Entree key={e.nom} {...e} />)}
        </Section>
        <Section titre="Compétences">
          <dl>
            {competences.map(([nom, liste]) => (
              <div key={nom}><dt>{nom} :</dt> <dd>{liste}</dd></div>
            ))}
          </dl>
        </Section>
        <Section titre="Formation">
          {formations.map((f) => <Entree key={f.nom} {...f} />)}
        </Section>
        <Section titre="Langues"><p>{langues}</p></Section>
      </main>
    </>
  );
}
