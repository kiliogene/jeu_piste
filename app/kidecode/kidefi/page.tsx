"use client";
import { useEffect, useState } from 'react';
import { Button } from "@/src/components/ui/button";
import { Checkbox } from "@/src/components/ui/checkbox";
import { CardHeader, CardTitle, CardContent, CardFooter } from "@/src/components/ui/card";
import { Label } from "@/src/components/ui/label";
import { Input } from "@/src/components/ui/input";
import Image from 'next/image';

const questions = [
   {
    id: 1,
    text: "Quel détail visuel dans le film Matrix est un clin d’oeil au roman de Lewis Carroll, “Alice au Pays des Merveilles” ?",
    answers: [
      { id: 'A', text: "Neo qui tombe dans un lac souterrain", correct: false },
      { id: 'B', text: "Lorsque Neo observe son reflet dans le miroir et y passe sa main à travers", correct: true },
      { id: 'C', text: "Les lunettes de soleil de Morpheus", correct: false },
      { id: 'D', text: "Neo suit le lapin tatoué sur l'épaule d'une jeune adepte de la mescaline", correct: false },
    ],
  },
   {
    id: 2,
    text: "Quel est le nom du personnage qui dit à Neo : “ Tu es ici parce que tu sais quelque chose. Ce que tu ne sais pas, c’est ce que c’est.” ?",
    answers: [
      { id: 'A', text: "Morpheus", correct: false },
      { id: 'B', text: "Trinity", correct: false },
      { id: 'C', text: "L’Oracle", correct: true },
      { id: 'D', text: "Tank", correct: false },
    ],
  },
  {
    id: 3,
    text: "Neo cache ses biens illégalement acquis dans la salle n°101. Que représente cette salle ?",
    answers: [
      { id: 'A', text: "La salle n°101 représente un nombre binaire, les 0 et les 1 étant utilisés par les ordinateurs pour stocker des informations.", correct: false },
      { id: 'B', text: "Le numéro 101 fait référence au premier étage, première porte, comme un symbole de début et de découverte ", correct: false },
      { id: 'C', text: "C’est un clin d’œil au roman 1984 de George Orwell, où la salle 101 représente la pire peur de chacun.", correct: false },
      { id: 'D', text: "C’est un clin d’œil au code HTTP 101, indiquant un changement de protocole — une métaphore du passage de Neo entre deux réalités.", correct: true },
    ],
  },
  {
    id: 4,
    text: "Matrix contient des références subtiles à différentes oeuvres littéraire. Dont l’oeuvre d’un philosophe français qui as déclaré “Matrix est sûrement le genre de film sur la Matrice que la Matrice elle-même aurait pu produire” De qui s’agit-il ? ",
    answers: [
      { id: 'A', text: "Descartes.", correct: true },
      { id: 'B', text: "Baudrillard ", correct: false },
      { id: 'C', text: "Deleuze", correct: false },
      { id: 'D', text: "Derrida", correct: false },
    ],
  },
];

export default function QuizPage() {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string[]>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [accessCode, setAccessCode] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(30);
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [userInput, setUserInput] = useState('');

  // Titre des étapes 
  const stepTitles ={
    1: "KIZZ", 
    2: "KICODE CADENAS",
    3: "KIPUZZLE", 
    4: "KIMAPS",
    5: "KIPHONE"
  }

  const handleCheckboxChange = (questionId: number, answerId: string) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: prev[questionId]?.includes(answerId)
        ? prev[questionId].filter(id => id !== answerId)
        : [...(prev[questionId] || []), answerId]
    }));
  };

  const generateAccessCode = () => {
    return Math.floor(1000 + Math.random() * 9000).toString();
  };

  const calculateScore = () => {
    let newScore = 0;
    questions.forEach(question => {
      const selected = selectedAnswers[question.id] || [];
      const correctAnswers = question.answers.filter(a => a.correct).map(a => a.id);
      if (selected.length === correctAnswers.length && 
          selected.every(id => correctAnswers.includes(id))) {
        newScore += 1;
      }
    });
    setScore(newScore);
    setIsSubmitted(true);
    setCurrentStep(2);
    setAccessCode(generateAccessCode());
  };

  useEffect(() => {
    if (currentStep !== 2 || !accessCode) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setCurrentStep(3); // Passe à l'étape 3 quand le timer expire
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentStep, accessCode]);

  // const handleInputSubmit = () => {
  //   // Vérification du code saisi
  //   if (userInput === accessCode) {
  //     alert("Code correct !");
  //     // Ici vous pouvez ajouter la logique de succès
  //   } else {
  //     alert("Code incorrect, veuillez réessayer");
  //   }
  // };

  return (
    <div className="min-h-[100vh] w-full bg-gradient-to-br p-4 md:p-8">
      <div className="mx-auto h-full">
        <CardHeader>
          <CardTitle className="flex flex-col items-center justify-center gap-2 text-blue-800">
            <div className="flex justify-center">
              <Image src="/LogoKiliogene.png" alt="Logo" width={150} height={150} className="object-contain text-center"/>
            </div>
            <span className="text-2xl md:text-3xl">ÉTAPE {currentStep}</span>
            <span className="text-2xl md:text-3xl font-bold">{stepTitles[currentStep]}</span>
          </CardTitle>
        </CardHeader>

        {currentStep === 1 && (
          <CardContent className="flex-1 overflow-y-auto space-y-8">
            {questions.map((question, index) => (
              <div key={question.id} className="space-y-4 p-4 bg-white rounded-lg">
                <div className="px-5 py-3 rounded-lg border border-blue-200 flex items-start gap-3">
                  <Label className="text-lg text-blue-800 flex-1">{question.text}</Label>
                </div>
                <div className="space-y-3 mt-3 pl-8">
                  {question.answers.map(answer => (
                    <div key={answer.id} className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded text-blue-800">
                      <Checkbox
                        id={`${question.id}-${answer.id}`}
                        checked={selectedAnswers[question.id]?.includes(answer.id) || false}
                        onCheckedChange={() => handleCheckboxChange(question.id, answer.id)}
                      />
                      <Label htmlFor={`${question.id}-${answer.id}`} className="flex-1 text-base hover:cursor-pointer">
                        <span className="font-semibold mr-2">{answer.id}.</span>
                        {answer.text}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        )}

        {currentStep === 2 && accessCode && (
          <CardContent className="flex flex-col items-center justify-center py-12">
            <div className="text-center mb-8">
              <div className="text-6xl font-extrabold text-blue-600 tracking-wider">
                {accessCode}
              </div>
              <div className="text-lg mt-4">
                Ce code expire dans {timeLeft} seconde{timeLeft !== 1 ? 's' : ''}
              </div>
            </div>
          </CardContent>
        )}

        {currentStep === 3 && (
          <CardContent className="flex flex-col items-center justify-center py-12 space-y-6">
            <div className="text-center space-y-6 py-50">
              <Input
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Saisissez votre réponse ici"
                className="text-center text-xl py-4 px-6 w-64 rounded-lg border-2 border-blue-800 focus:border-blue-500 focus-visible:ring-1 focus-visible:ring-blue-200 transition-colors"
                maxLength={4}
              />
            </div>
            {/* <Button 
              onClick={handleInputSubmit}
              className="w-full max-w-xs py-6 text-lg"
            >
              Valider le code
            </Button> */}
          </CardContent>
        )}

        <CardFooter className="">
          {currentStep === 1 && (
            <Button 
              onClick={calculateScore}
              className="w-full py-6 text-lg"
              disabled={Object.keys(selectedAnswers).length === 0}
            >
              Valider les réponses
            </Button>
          )}
          {/* {currentStep === 2 && (
            <Button 
              onClick={() => setCurrentStep(3)}
              variant="outline"
              className="w-full py-6 text-lg"
            >
              Passer à l'étape suivante
            </Button>
          )} */}
        </CardFooter>
      </div>
    </div>
  );
}