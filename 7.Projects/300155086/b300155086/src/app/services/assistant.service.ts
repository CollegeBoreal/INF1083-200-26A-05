import { ArchivedMessage } from './archive.service';
import { AIService } from './ai.service';
import {
  Injectable,
  inject,
  signal
} from '@angular/core';

import { ApplicationSettings, Http } from '@nativescript/core';

import { ChatMessage, MessageRole } from '../models/message.model';

import { FinanceService } from './finance.service';
import { PlannerService } from './planner.service';
import { WeatherService } from './weather.service';
import { FocusService } from './focus.service';

@Injectable({
  providedIn: 'root'
})
export class AssistantService {

  private finance = inject(FinanceService);
  private planner = inject(PlannerService);
  private weather = inject(WeatherService);
  private ai = inject(AIService);
  private focus = inject(FocusService);

  private storageKey = 'aura_chat_history';

  messages = signal<ChatMessage[]>(
    this.loadMessages()
  );

  engine = signal<'local' | 'gemini'>('local');
  thinking = signal(false);

  // SEND MESSAGE

  async sendMessage(content: string): Promise<void> {

    const question = content.trim();

    if (!question || this.thinking()) return;

    this.addMessage('user', question);

    this.thinking.set(true);

    this.engine.set('local');

    try {

      const answer = await this.generateResponse(question);

      this.addMessage('assistant', answer);

    } catch (error) {

      this.addMessage(
        'assistant',
        'Something went wrong. Please try again.'
      );

      console.log('Aura error:', error);

    } finally {

      this.thinking.set(false);

    }

  }

  // INTELLIGENCE ENGINE

  private async generateResponse(question: string): Promise<string> {
    const text = question.toLowerCase().normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    if (/weather|temperature|rain|snow|forecast|meteo|pluie|neige|prevision/.test(text)) {
      if (/next|tomorrow|week|forecast|demain|prochain|semaine|prevision/.test(text)) {
        return this.weatherForecast(text);
      }
      await this.weather.loadWeather();
      return this.weatherReport();
    }
    if (/finance|money|balance|spend|expense|income|budget|argent|solde|depense|revenu/.test(text)) {
      return this.analyzeFinances();
    }
    if (/briefing|overview|resume|summary|how is my day/.test(text)) {
      return this.dailyBriefing();
    }
    // FOCUS

    if (
      /\b(focus|pomodoro)\b|help me concentrate|my productivity|aide-moi a me concentrer|temps de concentration|mes sessions|minuteur|chronometre/
        .test(text)
    ) {
      return this.focusReport();
    }
    if (/idea|idee|suggestion/.test(text)) {
      return this.suggestIdeas();
    }
    if (/planner|plan|task|schedule|journee|tache|agenda|organis|my day/.test(text)) {
      return this.analyzePlanner();
    }
    if (/^(hello|hi|hey|bonjour|salut)[!. ]*$/.test(text)) {
      return 'Hello! I am Aura, your personal assistant.\n\nHow can I help you today?';
    }
    // GENERATIVE AI

    const aiResponse = await this.ai.ask(question);

    if (aiResponse) {

      this.engine.set('gemini');

      return aiResponse;

    }

    // INTELLIGENT ERROR HANDLING

    this.engine.set('local');

    const error = this.ai.lastError();

    if (error === 429) {

      return "Le quota de mon intelligence artificielle est actuellement atteint.";

    }

    if ([500, 502, 503, 504].includes(error)) {

      return "Mon moteur d'intelligence artificielle est temporairement indisponible. Essaie de nouveau dans quelques instants.";

    }

    if (error === 401 || error === 403) {

      return "Mon service d'intelligence artificielle rencontre un problème d'authentification.";

    }

    if (error === -1) {

      return "Je n'arrive pas à communiquer avec mon serveur. Vérifie ta connexion et réessaie.";

    }

    return "Je n'ai pas pu générer une réponse à ta demande. Peux-tu réessayer ?";
  }

  // =====================================
  // FINANCIAL INTELLIGENCE
  // =====================================

  private analyzeFinances(): string {

    const income = this.finance.income();

    const expenses = this.finance.expenses();

    const balance = this.finance.balance();

    const transactions = this.finance.transactions();

    if (transactions.length === 0) {

      return 'You have not recorded any transactions yet.\n\n'
        + 'Open Finance and add your first income or expense '
        + 'so I can help you understand your financial activity.';

    }

    const categories: Record<string, number> = {};

    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {

        categories[t.category] =
          (categories[t.category] || 0) + t.amount;

      });

    const sorted = Object.entries(categories)
      .sort((a, b) => b[1] - a[1]);

    let response = 'Here is your financial overview.\n\n';

    response += 'Income: ' + this.money(income) + '\n';

    response += 'Expenses: ' + this.money(expenses) + '\n';

    response += 'Balance: ' + this.money(balance) + '\n';

    response += 'Transactions: ' + transactions.length + '\n\n';

    if (sorted.length > 0) {

      response += 'Spending breakdown:\n\n';

      for (const [category, amount] of sorted) {

        response += '• ' + category
          + ': ' + this.money(amount) + '\n';

      }

      response += '\nYour largest expense category is '
        + sorted[0][0] + '.\n';

    }

    if (income > 0) {

      const retained = (
        (income - expenses) / income * 100
      ).toFixed(1);

      response += '\nRecorded income retained: '
        + retained + '%.\n';

    }

    if (balance < 0) {

      response += '\nYour recorded expenses exceed your income. '
        + 'Consider reviewing your non-essential spending.';

    }

    return response;

  }

  // =====================================
  // PLANNER INTELLIGENCE
  // =====================================

  private analyzePlanner(): string {

    const tasks = [...this.planner.todayTasks()]
      .sort((a, b) => a.time.localeCompare(b.time));

    const completed = this.planner.completedToday();

    const progress = this.planner.dailyProgress();

    if (tasks.length === 0) {

      return 'Your schedule is clear today.\n\n'
        + 'This is a good opportunity to define a new goal '
        + 'or start a focus session.';

    }

    let response = 'Here is your plan for today.\n\n';

    response += tasks.length + ' scheduled tasks.\n';

    response += completed + ' completed.\n';

    response += progress + '% daily progress.\n\n';

    for (const task of tasks) {

      const status = task.completed ? '✓' : '○';

      response += status + ' ' + task.time
        + ' — ' + task.title
        + ' (' + task.priority + ')\n';

    }

    const important = tasks.find(
      task => !task.completed && task.priority === 'high'
    );

    if (important) {

      response += '\nRecommended priority: '
        + important.title + '.\n';

      response += 'Try completing this task first if your '
        + 'schedule allows.';

    } else if (progress === 100) {

      response += '\nAll your tasks are completed. Great work!';

    }

    return response;

  }

  // =====================================
  // WEATHER INTELLIGENCE
  // =====================================

  private async weatherForecast(question: string): Promise<string> {
    try {
      const url = 'https://api.open-meteo.com/v1/forecast'
        + '?latitude=43.6532&longitude=-79.3832'
        + '&daily=temperature_2m_max,temperature_2m_min,weather_code,precipitation_probability_max'
        + '&timezone=America%2FToronto&forecast_days=8';
      const data = await Http.getJSON<any>(url);
      const daily = data?.daily;
      if (!daily || !Array.isArray(daily.time) || daily.time.length < 2) {
        return 'Weather forecast is currently unavailable.';
      }
      const tomorrowOnly = /tomorrow|demain/.test(question);
      const requestedDays = question.match(/\b(\d+)\s*(?:days?|jours?)\b/);
      const count = tomorrowOnly ? 1 : requestedDays
        ? Math.max(1, Math.min(7, Number(requestedDays[1]))) : 7;
      const end = Math.min(1 + count, daily.time.length);
      let response = tomorrowOnly
        ? "Here is tomorrow's forecast for Toronto.\n\n"
        : 'Here is your upcoming weather forecast for Toronto.\n\n';
      const temperature = (value: unknown): string =>
        typeof value === 'number' && Number.isFinite(value)
          ? Math.round(value) + '°C' : 'Unavailable';
      for (let i = 1; i < end; i++) {
        const probability = daily.precipitation_probability_max?.[i];
        response += daily.time[i] + '\n';
        response += this.forecastCondition(daily.weather_code?.[i]) + '\n';
        response += 'Low: ' + temperature(daily.temperature_2m_min?.[i]) + '\n';
        response += 'High: ' + temperature(daily.temperature_2m_max?.[i]) + '\n';
        response += 'Precipitation chance: '
          + (typeof probability === 'number' ? probability + '%' : 'Unavailable') + '\n\n';
      }
      return response + 'Source: Open-Meteo';
    } catch (error) {
      console.log('Forecast error:', error);
      return 'I could not retrieve the weather forecast.\n\n'
        + 'Please check your internet connection and try again.';
    }
  }

  private forecastCondition(code: number): string {
    if (code === 0) return 'Clear sky';
    if (code === 1) return 'Mainly clear';
    if (code === 2) return 'Partly cloudy';
    if (code === 3) return 'Overcast';
    if ([45, 48].includes(code)) return 'Fog';
    if ([51, 53, 55, 56, 57].includes(code)) return 'Drizzle';
    if ([61, 63, 65, 66, 67].includes(code)) return 'Rain';
    if ([71, 73, 75, 77].includes(code)) return 'Snow';
    if ([80, 81, 82].includes(code)) return 'Rain showers';
    if ([85, 86].includes(code)) return 'Snow showers';
    if ([95, 96, 99].includes(code)) return 'Thunderstorm';
    return 'Unknown conditions';
  }

  private weatherReport(): string {

    const weather = this.weather.weather();

    if (!weather) {

      return 'Weather information is currently unavailable.\n\n'
        + 'Check your Internet connection and refresh the '
        + 'Weather module.';

    }

    let response = 'Latest weather information for Toronto.\n\n';

    response += 'Temperature: '
      + weather.temperature + '°C\n';

    response += 'Feels like: '
      + weather.feelsLike + '°C\n';

    response += 'Conditions: '
      + weather.description + '\n';

    response += 'Humidity: '
      + weather.humidity + '%\n';

    response += 'Wind: '
      + weather.windSpeed + ' km/h\n';

    if (weather.temperature <= 5) {

      response += '\nIt is cold outside. Dress warmly.';

    } else if (weather.temperature >= 28) {

      response += '\nIt is warm outside. Remember to stay hydrated.';

    }

    return response;

  }

  // =====================================
  // FOCUS INTELLIGENCE
  // =====================================

  private focusReport(): string {

    let response = 'Let us make time for deep work.\n\n';

    response += 'Completed focus sessions: '
      + this.focus.sessionsCompleted() + '\n';

    response += 'Time focused: '
      + this.focus.focusedMinutes() + ' minutes\n';

    response += 'Current timer: '
      + this.focus.formattedTime() + '\n\n';

    if (this.focus.running()) {

      response += 'You already have an active session. '
        + 'Stay focused until the timer ends.';

    } else {

      response += 'My recommendation:\n\n'
        + '• Choose one important task.\n'
        + '• Start a 25-minute Focus session.\n'
        + '• Take a 5-minute break afterward.\n'
        + '• Repeat when you are ready.';

    }

    return response;

  }

  // =====================================
  // DAILY BRIEFING
  // =====================================

  private dailyBriefing(): string {

    const weather = this.weather.weather();

    let response = 'Here is your personal daily briefing.\n\n';

    response += 'PLANNER\n';

    response += this.planner.todayTasks().length
      + ' tasks scheduled today.\n';

    response += this.planner.dailyProgress()
      + '% completed.\n\n';

    response += 'FINANCE\n';

    response += 'Recorded balance: '
      + this.money(this.finance.balance()) + '\n';

    response += 'Recorded expenses: '
      + this.money(this.finance.expenses()) + '\n\n';

    response += 'WEATHER\n';

    response += weather
      ? weather.temperature + '°C — '
      + weather.description + '\n\n'
      : 'Weather unavailable.\n\n';

    response += 'FOCUS\n';

    response += this.focus.focusedMinutes()
      + ' minutes focused.\n';

    response += this.focus.sessionsCompleted()
      + ' sessions completed.\n\n';

    response += 'Make today count, one step at a time.';

    return response;

  }

  // SMART SUGGESTIONS

  private suggestIdeas(): string {

    return 'Here are four ideas for a productive day:\n\n'
      + '1. Complete your highest-priority task.\n\n'
      + '2. Review your spending and record missing transactions.\n\n'
      + '3. Start a distraction-free focus session.\n\n'
      + '4. Prepare tomorrow\'s schedule before going to sleep.';

  }

  // FORMAT MONEY

  private money(amount: number): string {

    return '$' + amount.toFixed(2) + ' CAD';

  }

  // =====================================
  // CONVERSATION HISTORY
  // =====================================

  private addMessage(
    role: MessageRole,
    content: string
  ): void {

    const message: ChatMessage = {

      id: Date.now().toString()
        + Math.random().toString(36).slice(2, 8),

      role,

      content,

      date: new Date().toISOString()

    };

    this.messages.update(items => [

      ...items,
      message

    ]);

    this.saveMessages();

  }
  restoreConversation(messages: ArchivedMessage[]): void {

    if (this.thinking()) return;

    this.messages.set(
      messages.map(message => ({ ...message }))
    );

    this.ai.restoreHistory(messages);

    this.engine.set('local');

    this.saveMessages();

  }
  clearConversation(): void {

    if (this.thinking()) return;

    this.messages.set([]);

    this.ai.clearHistory();

    this.engine.set('local');

    this.saveMessages();

  }

  private saveMessages(): void {

    ApplicationSettings.setString(

      this.storageKey,

      JSON.stringify(this.messages())

    );

  }

  private loadMessages(): ChatMessage[] {

    try {

      const saved = ApplicationSettings.getString(
        this.storageKey,
        '[]'
      );

      const parsed = JSON.parse(saved);

      return Array.isArray(parsed)
        ? parsed
        : [];

    } catch {

      return [];

    }

  }

}