// app/cgu/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "../components/sections/Navbar";
import Footer from "../components/sections/Footer";
import {
  FileText,
  BookOpen,
  Layers,
  UserCheck,
  ShieldCheck,
  Building2,
  Briefcase,
  Search,
  CalendarCheck,
  MessageSquare,
  Bell,
  CreditCard,
  Percent,
  FileSignature,
  ShieldAlert,
  Copyright,
  Lock,
  Scale,
  Server,
  UserX,
  CloudLightning,
  RefreshCw,
  HelpCircle,
  Gavel,
  Mail,
  ClipboardCheck,
  ChevronRight,
  ArrowLeft,
  Sparkles,
  AlertTriangle,
} from "lucide-react";

interface CGUSection {
  id: string;
  shortTitle: string;
  title: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

export default function CGUPage() {
  const [activeSection, setActiveSection] = useState<string>("preambule");

  const Placeholder = ({ children }: { children: React.ReactNode }) => (
    <span className="inline-block px-2 py-0.5 mx-0.5 rounded bg-amber-100/90 text-amber-900 border border-amber-300 font-mono text-[11px] sm:text-xs font-semibold">
      {children}
    </span>
  );

  const SubHeading = ({ children }: { children: React.ReactNode }) => (
    <h3 className="text-sm sm:text-base font-bold text-[#123B70] mt-6 mb-2.5">
      {children}
    </h3>
  );

  const sections: CGUSection[] = [
    {
      id: "preambule",
      shortTitle: "Préambule",
      title: "PRÉAMBULE",
      icon: <FileText className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-4">
          <p>
            Les présentes Conditions Générales d’Utilisation (ci-après les « CGU ») encadrent l’accès et l’utilisation de HOMEYA, plateforme immobilière numérique accessible depuis le site www.homeya.site et ses applications mobiles.
          </p>
          <p>
            HOMEYA permet aux propriétaires de publier et de gérer directement leurs biens, aux agents immobiliers indépendants d’utiliser des outils de publication et de gestion des visites, et à HOMEYA elle-même de proposer des services d’intermédiation immobilière lorsqu’elle intervient en qualité d’agent immobilier.
          </p>
          <p>
            Les CGU distinguent le rôle de HOMEYA comme exploitant de la plateforme de son rôle éventuel d’agent immobilier. Elles distinguent également les responsabilités des propriétaires et des agents immobiliers tiers.
          </p>
          <p>
            L’utilisateur est invité à lire attentivement les CGU avant de créer un compte ou d’utiliser une fonctionnalité. Certaines prestations payantes peuvent être soumises à des conditions particulières affichées avant la commande.
          </p>
        </div>
      ),
    },
    {
      id: "article-1",
      shortTitle: "Art. 1 — Objet",
      title: "ARTICLE 1 — OBJET ET CHAMP D’APPLICATION",
      icon: <BookOpen className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-4">
          <p>
            Les CGU définissent les conditions d’accès, d’inscription et d’utilisation de la plateforme HOMEYA, les règles applicables à la publication et à la consultation des annonces, à la messagerie, aux demandes de visite, aux frais de visite et aux éventuels services payants.
          </p>
          <p>
            Elles s’appliquent à toute personne qui consulte ou utilise HOMEYA, qu’elle dispose ou non d’un compte, sous réserve des dispositions particulières applicables à certaines fonctionnalités.
          </p>
          <p>
            L’utilisation de la plateforme vaut acceptation des CGU. Lorsque la loi ou la nature d’un service l’exige, HOMEYA recueille une acceptation expresse avant l’activation ou le paiement du service.
          </p>
        </div>
      ),
    },
    {
      id: "article-2",
      shortTitle: "Art. 2 — Définitions",
      title: "ARTICLE 2 — DÉFINITIONS",
      icon: <Layers className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-3">
          <p>
            <strong className="text-[#123B70]">Plateforme / HOMEYA :</strong> le site, les applications mobiles, les interfaces, outils et services numériques exploités sous la marque HOMEYA.
          </p>
          <p>
            <strong className="text-[#123B70]">Exploitant :</strong> la personne morale ou l’entreprise identifiée sur la plateforme comme éditrice et exploitante de HOMEYA.
          </p>
          <p>
            <strong className="text-[#123B70]">Utilisateur :</strong> toute personne qui consulte ou utilise la plateforme.
          </p>
          <p>
            <strong className="text-[#123B70]">Propriétaire :</strong> la personne qui déclare disposer de droits suffisants sur un bien et être habilitée à le proposer à la vente ou à la location.
          </p>
          <p>
            <strong className="text-[#123B70]">Agent immobilier :</strong> le professionnel qui exerce une activité d’intermédiation immobilière et utilise HOMEYA dans le respect des règles applicables.
          </p>
          <p>
            <strong className="text-[#123B70]">Annonceur :</strong> la personne qui publie une annonce : HOMEYA lorsqu’elle agit comme agent immobilier, un agent immobilier indépendant ou un propriétaire.
          </p>
          <p>
            <strong className="text-[#123B70]">Annonce :</strong> la présentation d’un bien immobilier et de ses caractéristiques sur la plateforme.
          </p>
          <p>
            <strong className="text-[#123B70]">Demande de visite :</strong> la demande d’un utilisateur souhaitant visiter un bien publié sur HOMEYA.
          </p>
          <p>
            <strong className="text-[#123B70]">Frais de visite :</strong> la somme éventuellement due par le demandeur pour la prestation de visite associée à certaines annonces, selon les règles des présentes CGU et les informations affichées avant paiement.
          </p>
          <p>
            <strong className="text-[#123B70]">Mandat :</strong> le contrat distinct par lequel un client confie une mission immobilière à un agent immobilier, dans la forme exigée par la réglementation applicable.
          </p>
          <p>
            <strong className="text-[#123B70]">Services payants :</strong> les abonnements, options, prestations ou frais proposés contre paiement sur la plateforme.
          </p>
        </div>
      ),
    },
    {
      id: "article-3",
      shortTitle: "Art. 3 — Rôles de HOMEYA",
      title: "ARTICLE 3 — NATURE DES SERVICES ET RÔLES DE HOMEYA",
      icon: <Building2 className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-4">
          <SubHeading>3.1. HOMEYA en qualité d’exploitant de plateforme numérique</SubHeading>
          <p>
            HOMEYA met à disposition des fonctionnalités permettant notamment de rechercher et consulter des biens, publier et gérer des annonces, recevoir des demandes de renseignements, demander et organiser des visites, échanger par messagerie, enregistrer des favoris et accéder à des services complémentaires.
          </p>

          <SubHeading>3.2. HOMEYA en qualité d’agent immobilier</SubHeading>
          <p>
            HOMEYA peut également exercer une activité d’intermédiation immobilière et intervenir directement auprès de propriétaires, bailleurs, vendeurs, acheteurs ou locataires. Selon la mission confiée et les autorisations requises, ses prestations peuvent notamment porter sur la recherche de biens, la commercialisation, la mise en relation, la présentation de biens, l’organisation et l’accompagnement des visites ou l’accompagnement des parties dans leurs démarches immobilières.
          </p>
          <p>
            Lorsque HOMEYA agit en qualité d’agent immobilier, l’étendue de sa mission, les pouvoirs qui lui sont confiés, sa rémunération et les obligations des parties sont déterminés par un mandat ou un accord distinct, établi dans la forme requise par les textes applicables. Les CGU ne remplacent pas ce mandat.
          </p>

          <SubHeading>3.3. Agents immobiliers indépendants</SubHeading>
          <p>
            La plateforme peut être utilisée par des agents immobiliers indépendants ou d’autres professionnels autorisés. Ils peuvent créer un compte professionnel, publier et gérer leurs annonces, recevoir des demandes, organiser des visites et communiquer avec les prospects.
          </p>
          <p>
            Ces professionnels agissent en leur nom et sous leur responsabilité. Ils demeurent responsables de leurs autorisations professionnelles, mandats, annonces, informations, frais, engagements, obligations fiscales et relations avec leurs clients. L’accès à HOMEYA ne crée pas, à lui seul, un mandat, une association, une relation d’emploi, une représentation ou une exclusivité entre HOMEYA et ces professionnels.
          </p>

          <SubHeading>3.4. Publication directe par les propriétaires</SubHeading>
          <p>
            Un propriétaire peut publier et gérer directement son bien sans recourir à HOMEYA ou à un agent immobilier tiers. Il gère alors ses demandes de renseignements, ses visites, ses échanges, ses négociations et ses relations avec les candidats sous sa propre responsabilité.
          </p>
          <p>
            La publication directe par un propriétaire ne signifie pas que HOMEYA agit comme son mandataire ou agent immobilier. HOMEYA fournit alors le service numérique de publication et de mise en relation, sauf accord distinct.
          </p>

          <SubHeading>3.5. Identification de la qualité de l’annonceur</SubHeading>
          <p>
            La qualité de l’annonceur doit être indiquée ou identifiable sur la fiche du bien ou dans les informations associées à l’annonce : HOMEYA agissant comme agent immobilier, agent immobilier indépendant ou propriétaire publiant directement. L’utilisateur doit vérifier cette information avant de demander une visite ou d’effectuer un paiement.
          </p>
          <p>
            La présence d’une annonce sur HOMEYA ne signifie pas automatiquement que HOMEYA a vérifié tous les titres, droits, caractéristiques ou éléments déclarés, ni qu’elle intervient comme mandataire dans l’opération.
          </p>
        </div>
      ),
    },
    {
      id: "article-4",
      shortTitle: "Art. 4 — Accès plateforme",
      title: "ARTICLE 4 — ACCÈS À LA PLATEFORME ET CONDITIONS D’UTILISATION",
      icon: <UserCheck className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-4">
          <p>
            La consultation de certaines annonces peut être accessible sans compte. La création d’un compte peut être nécessaire pour publier un bien, contacter un annonceur, utiliser la messagerie, demander une visite, gérer des favoris ou souscrire un service.
          </p>
          <p>
            L’utilisateur doit être âgé d’au moins 18 ans et disposer de la capacité juridique nécessaire pour utiliser les services et prendre les engagements proposés.
          </p>
          <p>
            L’utilisateur s’engage à utiliser HOMEYA conformément aux lois applicables, aux présentes CGU et aux règles de bonne conduite. Il lui est interdit d’utiliser la plateforme à des fins frauduleuses, illicites, trompeuses ou portant atteinte aux droits de tiers.
          </p>
          <p>
            HOMEYA peut faire évoluer les conditions techniques d’accès, les fonctionnalités et les exigences de sécurité, sous réserve des droits des utilisateurs et des obligations légales applicables.
          </p>
        </div>
      ),
    },
    {
      id: "article-5",
      shortTitle: "Art. 5 — Comptes & sécurité",
      title: "ARTICLE 5 — CRÉATION, VÉRIFICATION ET SÉCURITÉ DES COMPTES",
      icon: <ShieldCheck className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-4">
          <p>
            L’utilisateur s’engage à fournir des informations exactes, à jour et complètes lors de son inscription et à les actualiser en cas de changement. Il ne doit pas usurper l’identité d’un tiers ni utiliser des documents falsifiés.
          </p>
          <p>
            L’utilisateur est responsable de la confidentialité de ses identifiants et doit prendre les mesures raisonnables pour empêcher tout accès non autorisé à son compte. Il doit informer HOMEYA dans les meilleurs délais s’il soupçonne une compromission.
          </p>
          <p>
            HOMEYA peut demander des informations ou justificatifs complémentaires pour vérifier l’identité, les coordonnées, la qualité professionnelle ou les droits déclarés par un utilisateur. La vérification d’un compte ou l’attribution d’un badge ne constitue pas une garantie absolue de propriété, de solvabilité, de légitimité sur un bien ou d’absence de fraude.
          </p>
          <p>
            HOMEYA peut refuser, limiter, suspendre ou clôturer un compte en cas d’informations fausses, de documents douteux, d’activité illicite, de risque pour les utilisateurs, de violation des CGU ou d’obligation légale. Sauf urgence, risque de sécurité ou obligation légale contraire, l’utilisateur est informé des motifs et peut présenter ses observations.
          </p>
          <p>
            Chaque utilisateur est responsable des actions effectuées depuis son compte, sauf preuve d’une utilisation frauduleuse non imputable à sa négligence et signalée à HOMEYA dans les meilleurs délais.
          </p>
        </div>
      ),
    },
    {
      id: "article-6",
      shortTitle: "Art. 6 — Annonces",
      title: "ARTICLE 6 — PUBLICATION ET GESTION DES ANNONCES",
      icon: <FileText className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-4">
          <p>
            Seuls les utilisateurs autorisés par HOMEYA peuvent publier des annonces. L’annonceur garantit qu’il dispose des droits, autorisations ou mandats nécessaires pour proposer le bien à la vente ou à la location.
          </p>
          <p>
            L’annonceur s’engage à fournir des informations sincères, exactes, suffisamment précises et actualisées, notamment concernant :
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>la localisation et la nature du bien ;</li>
            <li>les caractéristiques, la superficie et l’état du bien, dans la mesure où ces informations sont connues ;</li>
            <li>le prix, le loyer, les charges et les conditions financières ;</li>
            <li>la disponibilité réelle du bien ;</li>
            <li>les photographies, vidéos et descriptions, qui doivent correspondre au bien proposé ;</li>
            <li>les éventuels frais, conditions ou restrictions pertinents pour le candidat.</li>
          </ul>
          <p>
            L’annonceur doit mettre à jour, suspendre ou retirer sans délai une annonce lorsque le bien n’est plus disponible, lorsque les informations deviennent inexactes ou lorsque son autorisation de commercialisation prend fin.
          </p>
          <p>
            Sont notamment interdits les annonces fictives, trompeuses, dupliquées de manière abusive, portant sur un bien que l’annonceur n’est pas autorisé à proposer, ainsi que les contenus discriminatoires, illicites ou portant atteinte aux droits de tiers.
          </p>
          <p>
            HOMEYA peut contrôler les annonces, demander des justificatifs, refuser leur publication, les dépublier, les modifier pour des raisons de présentation ou de conformité, ou suspendre le compte concerné. La modération ne constitue pas une certification systématique de toutes les informations.
          </p>
          <p>
            Les annonces peuvent être soumises à des règles de visibilité, de durée, de quota ou d’abonnement, affichées au moment de la publication ou de la souscription.
          </p>
        </div>
      ),
    },
    {
      id: "article-7",
      shortTitle: "Art. 7 — Obligations annonceurs",
      title: "ARTICLE 7 — OBLIGATIONS PARTICULIÈRES DES ANNONCEURS",
      icon: <Briefcase className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-4">
          <SubHeading>7.1. Propriétaires</SubHeading>
          <p>
            Le propriétaire qui publie directement un bien garantit qu’il dispose des droits nécessaires pour le proposer et qu’il est autorisé à organiser les visites et à échanger avec les candidats. Il est responsable de l’exactitude de l’annonce, de la disponibilité du bien, de l’accueil des visiteurs, des négociations et des accords qu’il conclut.
          </p>

          <SubHeading>7.2. Agents immobiliers indépendants</SubHeading>
          <p>
            L’agent immobilier indépendant garantit qu’il remplit les conditions légales et réglementaires applicables à l’exercice de son activité, qu’il dispose des inscriptions, cartes, garanties, assurances et mandats requis, et qu’il respecte les règles professionnelles applicables. Il doit pouvoir produire les justificatifs demandés par HOMEYA ou les autorités compétentes.
          </p>
          <p>
            L’agent indépendant est seul responsable de ses mandats, de ses honoraires et frais, de ses obligations d’information, de ses annonces, de la conduite des visites et des relations avec ses clients, sous réserve de ses obligations légales.
          </p>

          <SubHeading>7.3. HOMEYA comme annonceur ou agent immobilier</SubHeading>
          <p>
            Lorsque HOMEYA publie un bien ou organise une visite dans le cadre de sa propre activité d’agent immobilier, elle agit selon les informations, pouvoirs et limites de la mission qui lui a été confiée. Elle assume les obligations qui lui incombent en vertu de la réglementation et du mandat applicable.
          </p>
          <p>
            Aucun utilisateur ne peut présenter HOMEYA comme mandataire d’un propriétaire ou d’un client lorsque HOMEYA n’a pas accepté une telle mission.
          </p>
        </div>
      ),
    },
    {
      id: "article-8",
      shortTitle: "Art. 8 — Recherche & contact",
      title: "ARTICLE 8 — RECHERCHE, CONSULTATION ET CONTACT",
      icon: <Search className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-4">
          <p>
            Les outils de recherche, filtres, cartes, recommandations et résultats ont pour objet de faciliter la découverte des biens. Ils ne constituent ni une garantie d’exhaustivité, ni une garantie de disponibilité ou d’adéquation du bien aux besoins de l’utilisateur.
          </p>
          <p>
            L’utilisateur doit vérifier directement auprès de l’annonceur les informations essentielles, notamment la disponibilité, le prix, les charges, l’identité de la personne habilitée, les conditions de visite et les documents relatifs au bien.
          </p>
          <p>
            Les échanges initiés depuis HOMEYA peuvent se poursuivre directement entre les parties. Cette possibilité ne modifie pas la répartition des responsabilités prévue par les présentes CGU et, le cas échéant, par les mandats distincts.
          </p>
        </div>
      ),
    },
    {
      id: "article-9",
      shortTitle: "Art. 9 — Visites & frais",
      title: "ARTICLE 9 — ORGANISATION DES VISITES ET FRAIS DE VISITE",
      icon: <CalendarCheck className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-4">
          <SubHeading>9.1. Demande et organisation</SubHeading>
          <p>
            HOMEYA permet aux utilisateurs de demander une visite d’un bien publié. La gestion de la visite relève de la responsabilité de l’annonceur concerné, qu’il s’agisse de HOMEYA agissant comme agent immobilier, d’un agent immobilier indépendant ou d’un propriétaire.
          </p>
          <p>
            L’annonceur concerné est responsable de la confirmation de la demande, de la date, de l’heure et du lieu du rendez-vous, de la disponibilité du bien, de l’exactitude des informations communiquées et du respect des engagements pris envers le visiteur.
          </p>
          <p>
            Une demande de visite ne constitue ni une réservation définitive du bien, ni une promesse de vente ou de location, ni une garantie que le bien sera attribué au demandeur.
          </p>

          <SubHeading>9.2. Principe des frais de visite</SubHeading>
          <p>
            Les demandes de visite concernant les biens publiés par HOMEYA lorsqu’elle intervient en qualité d’agent immobilier ou par un agent immobilier indépendant peuvent être soumises au paiement de frais de visite. Ces frais sont à la charge de l’utilisateur qui demande la visite.
          </p>
          <p>
            Le montant, le bénéficiaire ou le prestataire auquel le paiement est dû, les modalités de paiement et les conditions applicables doivent être clairement présentés à l’utilisateur avant la validation de la demande et avant tout paiement. L’utilisateur doit pouvoir accepter ces conditions en connaissance de cause.
          </p>
          <p>
            Pour les biens publiés directement par leurs propriétaires, sans intervention d’un agent immobilier dans l’organisation de la visite, la visite est gratuite sur HOMEYA. HOMEYA ne facture pas de frais de visite au titre de son seul service de mise en relation dans ce cas. Le propriétaire ne doit pas présenter comme frais HOMEYA une somme qui n’a pas été annoncée et acceptée dans les conditions applicables.
          </p>
          <p>
            Si un propriétaire confie ensuite l’organisation de la visite à HOMEYA ou à un agent immobilier dans le cadre d’un mandat ou d’un accord distinct, les conditions financières de cette intervention doivent être communiquées séparément et clairement avant que le client ne s’engage.
          </p>

          <SubHeading>9.3. Nature des frais de visite</SubHeading>
          <p>
            Les frais de visite rémunèrent exclusivement la prestation de préparation, d’organisation et/ou d’accompagnement de la visite, selon le service effectivement proposé et décrit avant paiement. Ils sont distincts des honoraires ou commissions éventuellement dus au titre d’une opération de vente ou de location.
          </p>
          <p>Les frais de visite :</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>ne constituent pas une avance sur le loyer ;</li>
            <li>ne constituent pas un acompte sur le prix de vente ;</li>
            <li>ne constituent pas une caution, un dépôt de garantie ou une garantie locative ;</li>
            <li>ne constituent pas une commission de location ou de vente ;</li>
            <li>ne garantissent ni l’obtention du logement, ni la conclusion d’un contrat, ni un droit de priorité ou de réservation sur le bien.</li>
          </ul>
          <p>
            Le fait qu’un utilisateur visite le bien puis décide de ne pas le louer ou de ne pas l’acheter n’entraîne pas, à lui seul, le remboursement des frais lorsque la prestation de visite a été effectivement réalisée conformément aux conditions annoncées.
          </p>

          <SubHeading>9.4. Annulation, report et remboursement</SubHeading>
          <p>
            Lorsque HOMEYA ou l’agent immobilier responsable annule la visite, ne se présente pas ou ne peut pas faire visiter le bien pour une raison qui lui est imputable, l’utilisateur peut choisir, lorsque cela est possible, un report sans frais supplémentaires ou le remboursement intégral des frais de visite payés pour cette visite.
          </p>
          <p>
            Si l’annulation résulte de l’indisponibilité du bien ou d’un événement imputable à l’annonceur, le même principe de report ou de remboursement s’applique, sous réserve des règles impératives applicables.
          </p>
          <p>
            En cas d’absence du visiteur à un rendez-vous confirmé, ou d’annulation tardive par celui-ci, les frais peuvent rester acquis à l’organisateur uniquement si cette conséquence et les délais d’annulation ont été clairement portés à sa connaissance avant le paiement, si la prestation ou les frais engagés le justifient et sous réserve des droits impératifs du consommateur.
          </p>
          <p>
            Les demandes de remboursement doivent être adressées au prestataire ou bénéficiaire indiqué au moment du paiement, ou à HOMEYA lorsque le paiement a été encaissé par HOMEYA. Les modalités et délais de traitement sont communiqués au demandeur.
          </p>

          <SubHeading>9.5. Visites organisées directement par les propriétaires</SubHeading>
          <p>
            Pour les annonces publiées directement par les propriétaires, le propriétaire organise lui-même les visites et demeure responsable des rendez-vous, de l’accueil, de la sécurité et des suites données à la visite. HOMEYA ne garantit pas la réalisation de ces visites et n’est pas responsable des engagements pris directement entre le propriétaire et le visiteur, sauf faute propre ou obligation légale de HOMEYA.
          </p>

          <SubHeading>9.6. Absence de garantie d’attribution</SubHeading>
          <p>
            La réalisation d’une visite, même payante, ne confère aucun droit à la location ou à l’acquisition du bien. Le choix du candidat et la conclusion éventuelle d’un contrat relèvent des parties concernées, sous réserve de la loi et des engagements valablement pris.
          </p>
        </div>
      ),
    },
    {
      id: "article-10",
      shortTitle: "Art. 10 — Messagerie",
      title: "ARTICLE 10 — MESSAGERIE ET COMMUNICATIONS",
      icon: <MessageSquare className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-4">
          <p>
            La messagerie HOMEYA permet aux utilisateurs d’échanger au sujet des annonces, demandes de renseignements et visites. Les utilisateurs s’engagent à adopter un comportement respectueux et à ne pas transmettre de menaces, insultes, contenus illicites, sollicitations frauduleuses, documents falsifiés ou informations portant atteinte aux droits de tiers.
          </p>
          <p>
            Il est interdit d’utiliser la messagerie pour diffuser des logiciels malveillants, collecter illicitement des données, usurper une identité ou organiser une escroquerie.
          </p>
          <p>
            Les utilisateurs restent responsables du contenu de leurs messages, fichiers et pièces jointes. Ils doivent éviter de communiquer des données sensibles ou des documents confidentiels qui ne sont pas nécessaires à l’échange.
          </p>
          <p>
            HOMEYA peut mettre en place des mécanismes de sécurité, de signalement et de modération dans les limites de la loi, de ses obligations de confidentialité et de sa politique de protection des données. L’accès au contenu des communications ne peut intervenir que pour des finalités légitimes et dans les conditions prévues par la réglementation.
          </p>
          <p>
            Les utilisateurs peuvent signaler un message ou un comportement suspect par les moyens mis à disposition sur la plateforme ou à l’adresse de contact.
          </p>
        </div>
      ),
    },
    {
      id: "article-11",
      shortTitle: "Art. 11 — Favoris & alertes",
      title: "ARTICLE 11 — FAVORIS, NOTIFICATIONS ET FONCTIONNALITÉS COMPLÉMENTAIRES",
      icon: <Bell className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-4">
          <p>
            Les favoris, alertes, notifications et autres outils personnels sont fournis pour faciliter l’utilisation de HOMEYA. Ils peuvent dépendre de la disponibilité technique, des paramètres de l’appareil et des autorisations accordées par l’utilisateur.
          </p>
          <p>
            L’utilisateur peut modifier ses préférences de notification depuis les réglages disponibles, sous réserve des notifications nécessaires au fonctionnement, à la sécurité ou à la gestion de son compte.
          </p>
          <p>
            HOMEYA peut faire évoluer, ajouter, limiter ou retirer des fonctionnalités, dans le respect des engagements déjà souscrits et des dispositions légales applicables.
          </p>
        </div>
      ),
    },
    {
      id: "article-12",
      shortTitle: "Art. 12 — Abonnements",
      title: "ARTICLE 12 — ABONNEMENTS, SERVICES PAYANTS ET PAIEMENTS",
      icon: <CreditCard className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-4">
          <SubHeading>12.1. Présentation des offres</SubHeading>
          <p>
            HOMEYA peut proposer des abonnements ou services payants, notamment des formules destinées aux annonceurs ou professionnels. Les fonctionnalités incluses, quotas, prix, durée, date de début, conditions d’activation et éventuelles restrictions sont présentés avant la souscription.
          </p>
          <p>
            Les tarifs applicables sont ceux affichés au moment de la commande. Toute modification tarifaire s’applique aux nouvelles souscriptions ou aux renouvellements futurs après information de l’utilisateur, sans préjudice des engagements en cours.
          </p>

          <SubHeading>12.2. Commande et paiement</SubHeading>
          <p>
            Avant de confirmer une commande, l’utilisateur doit pouvoir consulter le récapitulatif du service, son prix total, sa durée, ses principales conditions et les moyens de paiement disponibles. Il lui appartient de vérifier les informations saisies.
          </p>
          <p>
            Le paiement peut être confié à un prestataire de paiement tiers. Dans ce cas, les opérations de paiement sont également soumises aux conditions de ce prestataire. HOMEYA ne demande jamais à l’utilisateur de communiquer son code secret ou son mot de passe de paiement.
          </p>
          <p>
            Un service payant est activé après confirmation du paiement, sauf indication contraire. En cas d’échec ou d’annulation du paiement, HOMEYA peut suspendre l’activation ou l’accès au service concerné.
          </p>

          <SubHeading>12.3. Durée, expiration et renouvellement</SubHeading>
          <p>
            La durée de chaque abonnement est indiquée avant paiement. À son expiration, les fonctionnalités associées peuvent être désactivées ou limitées. Un renouvellement automatique n’est appliqué que s’il est expressément indiqué et accepté au moment de la souscription.
          </p>

          <SubHeading>12.4. Remboursements et réclamations</SubHeading>
          <p>
            Les conditions de remboursement, d’annulation et, le cas échéant, de rétractation sont présentées avant la commande et appliquées conformément aux dispositions impératives du droit camerounais. Aucune clause des présentes CGU ne prive un consommateur d’un droit qui lui serait reconnu par la loi.
          </p>
          <p>
            Toute réclamation relative à un paiement doit être accompagnée, dans la mesure du possible, de la référence de transaction, de la date, du montant et du service concerné.
          </p>

          <SubHeading>12.5. Distinction des paiements immobiliers</SubHeading>
          <p>
            Les paiements des abonnements HOMEYA et les frais de visite affichés sur la plateforme sont distincts des loyers, cautions, dépôts de garantie, prix de vente, commissions ou autres sommes dues dans le cadre d’une transaction immobilière.
          </p>
          <p>
            Sauf indication expresse et accord distinct, HOMEYA ne collecte pas sur la plateforme les loyers, cautions, dépôts de garantie ou prix de vente dus entre propriétaires, vendeurs, acheteurs et locataires. Les paiements et formalités convenus directement entre ces parties sont effectués hors plateforme.
          </p>
          <p>
            Lorsqu’un paiement est encaissé par HOMEYA pour une prestation qu’elle fournit elle-même, l’identité du bénéficiaire, la nature de la prestation et les conditions applicables sont indiquées avant paiement.
          </p>
        </div>
      ),
    },
    {
      id: "article-13",
      shortTitle: "Art. 13 — Honoraires",
      title: "ARTICLE 13 — HONORAIRES ET COMMISSIONS IMMOBILIÈRES",
      icon: <Percent className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-4">
          <p>
            Les honoraires ou commissions liés à une mission d’intermédiation immobilière exercée par HOMEYA sont déterminés dans le mandat ou l’accord distinct conclu avec le client, dans le respect de la réglementation applicable. Ils ne se confondent pas avec les frais de visite.
          </p>
          <p>
            Les agents immobiliers indépendants déterminent et communiquent leurs propres honoraires et commissions sous leur responsabilité, conformément à leurs mandats et aux règles applicables. HOMEYA n’est pas responsable des sommes convenues entre un agent indépendant et son client, sauf lorsqu’elle en est elle-même le bénéficiaire ou intervient dans l’encaissement selon un accord clairement indiqué.
          </p>
          <p>
            Les propriétaires qui publient directement leurs biens sans intervention d’un agent immobilier ne sont pas soumis à une commission de HOMEYA du seul fait de la publication de l’annonce. Toute prestation supplémentaire payante doit faire l’objet d’une information et d’un accord distincts.
          </p>
          <p>
            Aucune commission ne peut être considérée comme due à HOMEYA du seul fait qu’un utilisateur a consulté une annonce ou échangé avec un autre utilisateur sur la plateforme. Les éventuels droits à rémunération de HOMEYA sont ceux prévus par un mandat ou un accord valable, dans les limites de la loi.
          </p>
          <p>
            Lorsque HOMEYA souhaite prévoir une protection contre le contournement d’une mission ou d’une commission, celle-ci doit figurer dans le mandat ou l’accord distinct, définir les personnes, opérations, période et conditions concernées, et respecter la réglementation applicable.
          </p>
        </div>
      ),
    },
    {
      id: "article-14",
      shortTitle: "Art. 14 — Transactions",
      title: "ARTICLE 14 — TRANSACTIONS ET FORMALITÉS CONTRACTUELLES HORS PLATEFORME",
      icon: <FileSignature className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-4">
          <p>
            HOMEYA facilite la publication, la recherche, la mise en relation, la communication et l’organisation des visites. À la date de la présente version, la plateforme ne constitue pas un service intégré de signature électronique ou de conclusion des contrats immobiliers.
          </p>
          <p>
            Les négociations finales, la signature des contrats de vente ou de location, la remise des clés, les paiements entre les parties et les formalités juridiques, administratives ou notariales sont réalisés directement entre les parties, en dehors de la plateforme, conformément à la réglementation applicable.
          </p>
          <p>
            Les utilisateurs doivent vérifier l’identité et la capacité des personnes avec lesquelles ils contractent, les droits sur le bien, les documents justificatifs, les conditions financières et la régularité de l’opération. Ils peuvent solliciter un professionnel du droit ou un notaire lorsque la nature de l’opération le requiert.
          </p>
          <p>
            Lorsque HOMEYA intervient comme agent immobilier, le fait que les contrats définitifs soient signés hors plateforme ne supprime pas les obligations qui lui incombent au titre de son mandat, de son intervention professionnelle et de la réglementation applicable.
          </p>
          <p>
            HOMEYA n’est pas partie aux contrats conclus directement entre utilisateurs lorsqu’elle n’y intervient pas en qualité de cocontractant ou de mandataire. Cette disposition ne limite pas sa responsabilité pour ses propres fautes, manquements ou obligations légales.
          </p>
        </div>
      ),
    },
    {
      id: "article-15",
      shortTitle: "Art. 15 — Lutte antifraude",
      title: "ARTICLE 15 — LUTTE CONTRE LA FRAUDE, SIGNALEMENTS ET MODÉRATION",
      icon: <ShieldAlert className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-4">
          <p>
            Les utilisateurs peuvent signaler une annonce, un compte, un message ou un comportement suspect. Ils sont invités à transmettre des éléments précis et de bonne foi, sans publier d’accusations non vérifiées.
          </p>
          <p>
            HOMEYA peut examiner les signalements, demander des justificatifs, masquer temporairement une annonce, limiter certaines fonctionnalités, suspendre un compte ou transmettre les informations aux autorités compétentes lorsque la loi l’exige ou le permet.
          </p>
          <p>
            HOMEYA peut recommander aux utilisateurs de ne pas verser d’argent avant d’avoir vérifié l’identité de leur interlocuteur, ses pouvoirs, l’existence et la disponibilité du bien ainsi que les conditions de l’opération. Les utilisateurs doivent se méfier des demandes de paiement urgentes, des coordonnées incohérentes et des documents suspects.
          </p>
          <p>
            Les mesures de modération sont prises en fonction des éléments disponibles et ne constituent pas une décision judiciaire sur les droits des personnes ou la propriété du bien.
          </p>
        </div>
      ),
    },
    {
      id: "article-16",
      shortTitle: "Art. 16 — Propriété intell.",
      title: "ARTICLE 16 — PROPRIÉTÉ INTELLECTUELLE ET CONTENUS DES UTILISATEURS",
      icon: <Copyright className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-4">
          <p>
            La marque HOMEYA, ses logos, éléments graphiques, interfaces, textes éditoriaux, logiciels, bases de données, architecture et éléments distinctifs sont protégés par les droits de propriété intellectuelle applicables. Sauf autorisation écrite, toute reproduction, extraction, adaptation ou exploitation non autorisée est interdite.
          </p>
          <p>
            Les contenus déposés par les utilisateurs, notamment photographies, vidéos, descriptions et documents, restent la propriété de leurs titulaires ou des personnes qui détiennent les droits correspondants. L’utilisateur garantit disposer des autorisations nécessaires pour les publier.
          </p>
          <p>
            En publiant un contenu, l’utilisateur accorde à l’exploitant de HOMEYA une autorisation non exclusive, gratuite pour la durée de mise en ligne et les besoins associés, mondiale et limitée aux finalités de fonctionnement, d’hébergement, d’affichage, de promotion et de communication de la plateforme. Cette autorisation comprend les adaptations techniques nécessaires (format, taille, recadrage) sans altération dénaturant le contenu.
          </p>
          <p>
            L’utilisateur peut demander le retrait de ses contenus, sous réserve des obligations légales de conservation, des besoins de preuve et des droits déjà accordés à des tiers. Le retrait d’une annonce n’efface pas automatiquement les contenus légalement conservés dans les sauvegardes ou archives nécessaires.
          </p>
          <p>
            HOMEYA peut retirer tout contenu qui porte atteinte aux droits d’un tiers, enfreint les CGU ou présente un risque juridique ou de sécurité.
          </p>
        </div>
      ),
    },
    {
      id: "article-17",
      shortTitle: "Art. 17 — Données pers.",
      title: "ARTICLE 17 — DONNÉES PERSONNELLES ET CONFIDENTIALITÉ",
      icon: <Lock className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-4">
          <p>
            HOMEYA traite des données personnelles nécessaires à la création et à la gestion des comptes, à la publication des annonces, à la mise en relation, à la gestion des demandes de visite, aux paiements des services, à la sécurité, à la prévention de la fraude et au support.
          </p>
          <p>
            Les catégories de données, les finalités, les bases juridiques, les destinataires, les durées de conservation, les éventuels transferts, les droits des personnes et les modalités d’exercice de ces droits sont détaillés dans la Politique de confidentialité HOMEYA, qui complète les présentes CGU.
          </p>
          <p>
            L’utilisateur est invité à consulter cette politique avant de fournir ses données. Les demandes relatives aux données personnelles peuvent être adressées à{" "}
            <a
              href="mailto:contact@homeya.site"
              className="text-[#F77500] underline font-semibold"
            >
              contact@homeya.site
            </a>
            , en précisant l’objet de la demande et les informations permettant de traiter celle-ci de manière sécurisée.
          </p>
          <p>
            HOMEYA met en œuvre des mesures techniques et organisationnelles raisonnables et appropriées pour protéger les données. Aucun système ne pouvant garantir une sécurité absolue, les utilisateurs doivent également protéger leurs identifiants et éviter de transmettre des informations sensibles par des canaux inadaptés.
          </p>
          <p>
            Les données peuvent être communiquées aux annonceurs ou interlocuteurs concernés dans la mesure nécessaire au traitement d’une demande de renseignement ou de visite, ainsi qu’aux prestataires techniques et de paiement dans le cadre de leurs missions et selon les conditions décrites dans la Politique de confidentialité.
          </p>
          <p>
            Les droits des personnes sont exercés conformément à la législation camerounaise applicable en matière de protection des données personnelles. La suppression d’un compte peut être soumise à la conservation de certaines informations lorsque la loi, la sécurité, la prévention de la fraude ou la défense de droits en justice le justifie.
          </p>
        </div>
      ),
    },
    {
      id: "article-18",
      shortTitle: "Art. 18 — Responsabilité",
      title: "ARTICLE 18 — RESPONSABILITÉ DE HOMEYA ET DES UTILISATEURS",
      icon: <Scale className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-4">
          <SubHeading>18.1. Lorsque HOMEYA agit uniquement comme plateforme</SubHeading>
          <p>
            Pour les annonces publiées directement par un propriétaire ou par un agent immobilier indépendant, HOMEYA fournit un service numérique de publication et de mise en relation. Sauf engagement distinct, HOMEYA ne devient pas propriétaire, vendeur, bailleur, locataire, mandataire ou garant du bien ou de l’opération.
          </p>
          <p>
            Le propriétaire ou l’agent annonceur demeure responsable de l’exactitude de son annonce, de ses droits sur le bien, de sa disponibilité, de ses documents, de ses engagements et de l’organisation des visites qu’il gère.
          </p>

          <SubHeading>18.2. Lorsque HOMEYA agit comme agent immobilier</SubHeading>
          <p>
            Lorsque HOMEYA intervient elle-même comme agent immobilier, elle assume les obligations professionnelles, contractuelles et légales attachées à cette intervention, dans les limites de son mandat et de la réglementation applicable. Elle ne peut invoquer sa qualité d’exploitant de plateforme pour écarter les responsabilités découlant de sa propre activité d’agent immobilier.
          </p>

          <SubHeading>18.3. Vérifications et informations</SubHeading>
          <p>
            Les contrôles, badges, demandes de justificatifs ou opérations de modération réalisés par HOMEYA ne constituent pas, sauf mention expresse, une garantie absolue de l’authenticité de tous les documents, de la propriété du bien, de sa conformité technique ou juridique, de sa disponibilité permanente ou de la solvabilité d’un utilisateur.
          </p>

          <SubHeading>18.4. Limites</SubHeading>
          <p>
            Dans les limites autorisées par la loi, HOMEYA ne répond pas des actes, omissions, déclarations, paiements ou contrats conclus directement entre utilisateurs lorsqu’elle n’y intervient pas elle-même. Elle ne peut toutefois exclure sa responsabilité en cas de faute qui lui est propre, de manquement à ses obligations légales ou contractuelles, ou dans toute situation où une exclusion serait interdite par la loi.
          </p>
          <p>
            HOMEYA ne garantit pas un accès ininterrompu ou exempt d’erreurs à la plateforme. Elle peut connaître des interruptions liées à la maintenance, aux mises à jour, aux réseaux, aux hébergeurs, aux prestataires ou à des événements indépendants de sa volonté.
          </p>
        </div>
      ),
    },
    {
      id: "article-19",
      shortTitle: "Art. 19 — Disponibilité",
      title: "ARTICLE 19 — DISPONIBILITÉ, MAINTENANCE ET ÉVOLUTION",
      icon: <Server className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-4">
          <p>
            HOMEYA s’efforce de maintenir la plateforme accessible et fonctionnelle, sans garantir une disponibilité permanente. Des opérations de maintenance, de sécurité, de correction ou d’évolution peuvent entraîner une interruption temporaire de tout ou partie des services.
          </p>
          <p>
            HOMEYA peut modifier les fonctionnalités, interfaces, conditions techniques ou modalités d’utilisation pour des raisons de sécurité, d’amélioration, d’évolution commerciale ou de conformité. Les modifications substantielles des services payants déjà souscrits sont traitées conformément aux engagements contractuels et à la loi.
          </p>
        </div>
      ),
    },
    {
      id: "article-20",
      shortTitle: "Art. 20 — Résiliation compte",
      title: "ARTICLE 20 — SUSPENSION, RÉSILIATION ET SUPPRESSION DU COMPTE",
      icon: <UserX className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-4">
          <p>
            L’utilisateur peut cesser d’utiliser la plateforme et demander la clôture de son compte par les moyens proposés dans l’application ou en écrivant à{" "}
            <a
              href="mailto:contact@homeya.site"
              className="text-[#F77500] underline font-semibold"
            >
              contact@homeya.site
            </a>
            .
          </p>
          <p>
            HOMEYA peut suspendre ou résilier un compte en cas de violation des CGU, fraude présumée, usurpation d’identité, annonce illicite ou trompeuse, défaut de justificatifs requis, atteinte à la sécurité, comportement abusif ou obligation légale.
          </p>
          <p>
            Lorsque cela est possible, HOMEYA informe l’utilisateur du motif de la mesure et lui permet de présenter ses observations. Une suspension immédiate peut être appliquée lorsqu’elle est nécessaire pour prévenir un dommage, une fraude, un risque de sécurité ou respecter une obligation légale.
          </p>
          <p>
            La clôture d’un compte n’efface pas les sommes déjà dues, les responsabilités nées avant la clôture, les mandats distincts ni les obligations de conservation imposées par la loi.
          </p>
        </div>
      ),
    },
    {
      id: "article-21",
      shortTitle: "Art. 21 — Force majeure",
      title: "ARTICLE 21 — FORCE MAJEURE",
      icon: <CloudLightning className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-4">
          <p>
            Aucune partie ne peut être tenue responsable d’un manquement résultant d’un événement répondant aux critères de la force majeure au regard du droit applicable, sous réserve des obligations qui ne peuvent légalement être écartées. La partie concernée informe l’autre dans un délai raisonnable et prend les mesures raisonnables pour limiter les conséquences de l’événement.
          </p>
        </div>
      ),
    },
    {
      id: "article-22",
      shortTitle: "Art. 22 — Modification CGU",
      title: "ARTICLE 22 — MODIFICATION DES CGU",
      icon: <RefreshCw className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-4">
          <p>
            HOMEYA peut modifier les présentes CGU afin de tenir compte des évolutions légales, réglementaires, techniques, fonctionnelles ou commerciales. La version applicable est celle publiée sur la plateforme avec sa date de mise à jour.
          </p>
          <p>
            En cas de modification substantielle, HOMEYA informe les utilisateurs par un moyen approprié. Lorsque la loi ou la nature de la modification l’exige, une nouvelle acceptation est recueillie. L’utilisateur qui refuse les nouvelles conditions peut cesser d’utiliser les services concernés et, le cas échéant, demander la clôture de son compte, sous réserve des engagements en cours.
          </p>
        </div>
      ),
    },
    {
      id: "article-23",
      shortTitle: "Art. 23 — Réclamations",
      title: "ARTICLE 23 — RÉCLAMATIONS ET RÈGLEMENT DES DIFFÉRENDS",
      icon: <HelpCircle className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-4">
          <p>
            Toute réclamation relative à la plateforme, à une annonce publiée par HOMEYA, à une demande de visite ou à un service payé à HOMEYA peut être adressée à{" "}
            <a
              href="mailto:contact@homeya.site"
              className="text-[#F77500] underline font-semibold"
            >
              contact@homeya.site
            </a>
            . La réclamation doit décrire les faits et inclure, si possible, les références de l’annonce, de la demande ou du paiement.
          </p>
          <p>
            Lorsqu’un différend concerne une annonce publiée par un propriétaire ou un agent immobilier indépendant, l’utilisateur doit également contacter l’annonceur concerné. HOMEYA peut faciliter la transmission d’une réclamation ou examiner un signalement relevant de ses règles de plateforme, sans se substituer à l’annonceur dans ses obligations.
          </p>
          <p>
            Les parties sont invitées à rechercher une solution amiable avant toute procédure judiciaire, sans que cette démarche ne prive quiconque du droit de saisir une autorité ou une juridiction compétente.
          </p>
        </div>
      ),
    },
    {
      id: "article-24",
      shortTitle: "Art. 24 — Droit applicable",
      title: "ARTICLE 24 — DROIT APPLICABLE ET JURIDICTION COMPÉTENTE",
      icon: <Gavel className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-4">
          <p>
            Les présentes CGU sont régies par le droit de la République du Cameroun, sous réserve des règles impératives éventuellement applicables.
          </p>
          <p>
            À défaut de règlement amiable, tout litige relève des juridictions camerounaises matériellement et territorialement compétentes, déterminées conformément aux règles de procédure applicables. Les litiges relatifs à une opération immobilière peuvent également relever des règles de compétence liées à la situation de l’immeuble lorsque la loi le prévoit.
          </p>
        </div>
      ),
    },
    {
      id: "article-25",
      shortTitle: "Art. 25 — Contact",
      title: "ARTICLE 25 — CONTACT",
      icon: <Mail className="w-4 h-4 text-[#F77500]" />,
      content: (
        <div className="space-y-4">
          <p>
            Pour toute question concernant les présentes CGU, l’utilisation de HOMEYA, une réclamation ou une demande relative à un compte, l’utilisateur peut contacter HOMEYA :
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-[#123B70]">E-mail :</strong>{" "}
              <a
                href="mailto:contact@homeya.site"
                className="text-[#F77500] underline font-semibold"
              >
                contact@homeya.site
              </a>
            </li>
            <li>
              <strong className="text-[#123B70]">Site internet :</strong> www.homeya.site
            </li>
            <li>
              <strong className="text-[#123B70]">Adresse de l’exploitant :</strong> Bafoussam,Cameroun
            </li>
            {/* <li>
              <strong className="text-[#123B70]">
                Dénomination sociale et informations légales de l’exploitant :
              </strong>{" "}
              <Placeholder>[à compléter avant publication]</Placeholder>
            </li> */}
          </ul>
        </div>
      ),
    },
  ];

  // Suivi automatique de la section active au défilement
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );

    sections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const navOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 text-gray-900">
      <Navbar />

      {/* En-tête de page & Fil d'Ariane */}
  <section className="bg-[#0A111E] text-white py-16 relative overflow-hidden">

<div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-[#F77500]/15 rounded-full blur-[120px]" />


<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

{/* Breadcrumb */}

<div className="flex items-center space-x-2 text-xs text-gray-400 mb-6">

<Link href="/" className="hover:text-white transition-colors">

Accueil

</Link>

<ChevronRight className="w-3 h-3 text-gray-500" />

<span className="text-[#F77500] font-semibold">

Conditions Générales d&apos;Utilisation

</span>

</div>


<div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 mb-4 backdrop-blur-md">

<Sparkles className="w-3.5 h-3.5 text-[#F77500]" />

<span className="text-xs font-bold uppercase tracking-widest text-gray-300">

Document Légal Officiel

</span>

</div>


<h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">

Conditions Générales <br />

<span className="bg-gradient-to-r from-white via-gray-200 to-[#F77500] bg-clip-text text-transparent">

d&apos;Utilisation (CGU)

</span>

</h1>


<p className="mt-4 text-xs sm:text-sm text-gray-400 max-w-xl font-light">

Mise à jour : Septembre 2026. Ce document encadre les règles d&apos;accès,

de sécurité et de transparence sur l&apos;écosystème <strong>homeya.site</strong>.

</p>

</div>

</section>

      {/* Navigation Mobile Uniquement (Barre horizontale défilante) */}
      <div className="lg:hidden sticky top-[65px] z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 py-3 px-4 overflow-x-auto no-scrollbar shadow-sm">
        <div className="flex space-x-2 w-max">
          {sections.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              onClick={(e) => scrollToSection(e, sec.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                activeSection === sec.id
                  ? "bg-[#123B70] text-white shadow-sm"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {sec.shortTitle}
            </a>
          ))}
        </div>
      </div>

      {/* Corps Principal : Sommaire Desktop + Contenu */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Sommaire Desktop Uniquement */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-24 bg-white border border-gray-200/80 rounded-3xl p-6 shadow-sm">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#123B70] mb-4">
              Sommaire des articles
            </h3>

            <nav className="space-y-1 max-h-[60vh] overflow-y-auto pr-1">
              {sections.map((sec) => {
                const isActive = activeSection === sec.id;
                return (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    onClick={(e) => scrollToSection(e, sec.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-2xl text-xs font-bold transition-all text-left ${
                      isActive
                        ? "bg-[#123B70] text-white shadow-md"
                        : "text-gray-600 hover:bg-gray-100 hover:text-[#123B70]"
                    }`}
                  >
                    <div
                      className={`p-1.5 rounded-lg flex-shrink-0 ${
                        isActive ? "bg-white/10" : "bg-gray-100"
                      }`}
                    >
                      {sec.icon}
                    </div>
                    <span className="truncate" title={sec.title}>
                      {sec.title}
                    </span>
                  </a>
                );
              })}
            </nav>

            {/* Encadré d'assistance rapide */}
            <div className="mt-6 pt-5 border-t border-gray-100 space-y-2.5">
              <div className="flex items-center space-x-2 text-xs font-bold text-[#123B70]">
                <Mail className="w-4 h-4 text-[#F77500]" />
                <span>Une question juridique ?</span>
              </div>
              <p className="text-[11px] text-gray-500 leading-relaxed">
                Notre équipe support répond à vos demandes relatives à la conformité et aux comptes sous 24h.
              </p>
              <a
                href="mailto:contact@homeya.site"
                className="inline-block text-xs font-bold text-[#F77500] hover:underline"
              >
                contact@homeya.site &rarr;
              </a>
            </div>
          </aside>

          {/* Détail des articles */}
          <section className="col-span-1 lg:col-span-8 space-y-8 lg:space-y-10">
            {sections.map((sec) => (
              <article
                key={sec.id}
                id={sec.id}
                className="scroll-mt-28 bg-white border border-gray-200/80 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-gray-100">
                  <div className="p-3 rounded-2xl bg-[#F77500]/10 border border-[#F77500]/20 flex-shrink-0">
                    {sec.icon}
                  </div>
                  <h2 className="text-base sm:text-lg font-extrabold text-[#123B70] leading-snug">
                    {sec.title}
                  </h2>
                </div>

                <div className="text-xs sm:text-sm text-gray-700 leading-relaxed font-normal">
                  {sec.content}
                </div>
              </article>
            ))}

            {/* Bouton Retour Accueil */}
            <div className="pt-6 flex justify-between items-center">
              <Link
                href="/"
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-gray-100 hover:bg-gray-200 text-[#123B70] text-xs font-bold transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Retourner à l&apos;accueil</span>
              </Link>
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}