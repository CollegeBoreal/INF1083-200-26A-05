import { MemoryService } from '../services/memory.service';
import { ArchiveService } from '../services/archive.service';
import { MicrophoneService } from '../services/microphone.service';
import { NeuralVoiceService } from '../services/neural-voice.service';
import { VoiceService } from '../services/voice.service';
import { AssistantService } from '../services/assistant.service';
import {
  Component,
  inject,
  signal,
  effect,
  NO_ERRORS_SCHEMA
} from '@angular/core';

import {
  NativeScriptCommonModule,
  NativeScriptFormsModule
} from '@nativescript/angular';

import {
  Page,
  EventData,
  View,
  WebView,
  Color,
  ApplicationSettings,
  Dialogs,
  ScrollView,
  Utils
} from '@nativescript/core';

import { Icons } from '../models/icons';
import { ThemeService } from '../services/theme.service';
import { WeatherService } from '../services/weather.service';
import { FinanceService } from '../services/finance.service';
import { PlannerService } from '../services/planner.service';
import { FocusService, FocusMode } from '../services/focus.service';
import { TransactionType } from '../models/transaction.model';
import { TaskPriority } from '../models/task.model';

@Component({
  selector: 'Home',
  standalone: true,
  imports: [
    NativeScriptCommonModule,
    NativeScriptFormsModule
  ],
  schemas: [NO_ERRORS_SCHEMA],
  templateUrl: './home.component.html'
})

export class HomeComponent {

  icons = Icons;

  themeService = inject(ThemeService);
  assistantService = inject(AssistantService);
  archiveService = inject(ArchiveService);
  memoryService = inject(MemoryService);
  drawerOpen = signal(false);

  archiveSearch = signal('');

  neuralVoice = inject(NeuralVoiceService);
  microphone = inject(MicrophoneService);
  liveVoiceMode = signal(false);
  voiceFullscreen = signal(false);
  private liveSession = 0;
  private silenceRetries = 0;

  private pendingVoiceId = signal('');
  voiceService = inject(VoiceService);
  chatInput = '';
  copiedMessage = signal('');
  private mainScroll: ScrollView | null = null;
  chatSuggestions = [
    {
      icon: 'calendar-days',
      title: 'Plan my day',
      subtitle: 'Organize your priorities'
    },
    {
      icon: 'wallet',
      title: 'Analyze my spending',
      subtitle: 'Understand your finances'
    },
    {
      icon: 'cloud-sun',
      title: "What's the weather?",
      subtitle: 'Prepare for your day'
    },
    {
      icon: 'timer',
      title: 'Help me focus',
      subtitle: 'Improve your productivity'
    },
    {
      icon: 'sparkles',
      title: 'Give me my daily briefing',
      subtitle: 'Everything in one place'
    }
  ];
  focusService = inject(FocusService);

  focusModes: { id: FocusMode; label: string }[] = [
    { id: 'focus', label: 'Focus' },
    { id: 'short', label: 'Short break' },
    { id: 'long', label: 'Long break' }
  ];
  plannerService = inject(PlannerService);

  showTaskForm = signal(false);

  calendarOffset = signal(0);

  taskTitle = '';

  taskDescription = '';

  taskTime = '09:00';

  taskPriority = signal<TaskPriority>('medium');

  taskCategory = signal('Personal');

  taskCategories = [
    'Personal',
    'Education',
    'Work',
    'Health',
    'Shopping',
    'Other'
  ];

  taskPriorities: TaskPriority[] = [
    'low',
    'medium',
    'high'
  ];
  financeService = inject(FinanceService);

  showBalance = signal(true);

  showTransactionForm = signal(false);

  transactionType = signal<TransactionType>('expense');

  transactionTitle = '';

  transactionAmount = '';

  transactionCategory = signal('Other');

  expenseCategories = [
    'Food',
    'Transport',
    'Housing',
    'Shopping',
    'Entertainment',
    'Education',
    'Health',
    'Other'
  ];

  incomeCategories = [
    'Salary',
    'Freelance',
    'Scholarship',
    'Gift',
    'Other'
  ];

  categoryColors = [
    '#A78BFA',
    '#93C5FD',
    '#6EE7B7',
    '#F9A8D4',
    '#FCD34D',
    '#FDA4AF',
    '#67E8F9',
    '#94A3B8'
  ];
  weatherService = inject(WeatherService);

  private sphereWebView: WebView | null = null;

  private focusWebView: WebView | null = null;

  private focusRingEffect = effect(() => {
    this.updateFocusRing(
      this.focusService.progress(),
      this.themeService.theme()
    );
  });


  started = signal(
    ApplicationSettings.getBoolean('aura_started', false)
  );

  activeTab = signal('home');

  tabs = [
    {
      id: 'home',
      icon: Icons['house'],
      label: 'Home'
    },
    {
      id: 'finance',
      icon: Icons['wallet'],
      label: 'Finance'
    },
    {
      id: 'assistant',
      icon: Icons['orbit'],
      label: 'Aura'
    },
    {
      id: 'planner',
      icon: Icons['calendar-days'],
      label: 'Planner'
    },
    {
      id: 'profile',
      icon: Icons['user-round'],
      label: 'Profile'
    }
  ];

  // INITIALIZATION

  constructor(private page: Page) {

    this.page.actionBarHidden = true;

    this.updateStatusBar();

    this.weatherService.loadWeather();

    // AURA VOICE STATE
    // ANDROID VOICE SPHERE ANIMATION

    effect((onCleanup) => {

      const speaking =
        this.neuralVoice.speaking();

      const engine =
        this.neuralVoice.engine();

      const tab =
        this.activeTab();

      if (
        !speaking ||
        engine !== 'android' ||
        tab !== 'assistant'
      ) return;

      this.setSphereMode('speaking');

      const animation = setInterval(() => {
        if (!this.sphereWebView?.android) return;
        const amplitude =
          0.25 + Math.random() * 0.65;

        this.sphereWebView?.android?.evaluateJavascript(
          `window.setMicrophoneAmplitude &&
             window.setMicrophoneAmplitude(${amplitude});`,
          null
        );

      }, 90);

      onCleanup(() => {

        clearInterval(animation);

        this.sphereWebView?.android?.evaluateJavascript(
          'window.setMicrophoneAmplitude && window.setMicrophoneAmplitude(0);',
          null
        );

      });

    });
    effect(() => {

      if (this.activeTab() !== 'assistant') return;

      if (this.microphone.listening()) {

        this.setSphereMode('listening');

      } else if (this.neuralVoice.speaking()) {

        this.setSphereMode('speaking');

      } else if (
        this.microphone.processing() ||
        this.neuralVoice.loading() ||
        this.assistantService.thinking()
      ) {

        this.setSphereMode('thinking');

      } else {

        this.setSphereMode('idle');

      }
    });
    effect(() => {

      const completedId = this.neuralVoice.completedId();

      const pendingId = this.pendingVoiceId();

      if (
        completedId &&
        completedId === pendingId &&
        this.liveVoiceMode() &&
        this.voiceFullscreen()
      ) {

        const session = this.liveSession;

        this.pendingVoiceId.set('');

        setTimeout(() => {

          if (
            session === this.liveSession &&
            this.liveVoiceMode() &&
            this.voiceFullscreen()
          ) {

            void this.startLiveListening();

          }

        }, 600);

      }

    });
    // AUTOMATIC SILENCE RETRY

    effect(() => {

      const error = this.microphone.error();

      if (
        !this.liveVoiceMode() ||
        !this.voiceFullscreen() ||
        !error
      ) return;

      if (
        !error.includes('No speech detected') &&
        !error.includes('Speech recognition error: 7') &&
        !error.includes('Speech recognition error: 6')
      ) return;

      if (this.silenceRetries >= 3) {

        this.closeVoiceMode();

        return;

      }

      this.silenceRetries++;

      const session = this.liveSession;

      setTimeout(() => {

        if (
          session === this.liveSession &&
          this.liveVoiceMode() &&
          this.voiceFullscreen()
        ) {

          void this.startLiveListening();

        }

      }, 1500);

    });


  }

  // GREETING

  get greeting(): string {

    const hour = new Date().getHours();

    if (hour < 12) return 'Good morning.';

    if (hour < 18) return 'Good afternoon.';

    return 'Good evening.';

  }

  // DATE

  get today(): string {

    return new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric'
    }).toUpperCase();

  }

  // THEME SYSTEM

  toggleTheme(): void {

    this.themeService.toggleTheme();

    this.updateStatusBar();

    this.updateSphereTheme();

  }

  updateStatusBar(): void {

    const dark = this.themeService.theme() === 'dark';

    this.page.statusBarStyle = dark
      ? 'light'
      : 'dark';

    this.page.backgroundColor = new Color(
      dark ? '#09090E' : '#F7F5F0'
    );

  }

  // WELCOME SCREEN

  start(): void {

    this.started.set(true);

    this.activeTab.set('home');

    ApplicationSettings.setBoolean(
      'aura_started',
      true
    );

  }
  back(): void {

    this.stopVoice();

    this.sphereWebView = null;

    this.started.set(false);

    ApplicationSettings.setBoolean(
      'aura_started',
      false
    );

  }

  // NAVIGATION

  selectTab(tab: string): void {

    if (this.activeTab() === tab) return;

    this.microphone.cancel();

    if (tab !== 'assistant') {

      this.stopLiveVoice();

      this.voiceFullscreen.set(false);

      this.sphereWebView = null;

    }

    this.activeTab.set(tab);

    if (tab === 'weather') {

      this.weatherService.loadWeather();

    }

  }

  // =====================================
  // AURA NEURAL SPHERE
  // =====================================

  prepareSphere(event: EventData | Event): void {

    const webView =
      (event as EventData).object as WebView;

    if (!webView) return;

    if (webView.android) {

      webView.android.setBackgroundColor(0);

      webView.android.setVerticalScrollBarEnabled(false);

      webView.android.setHorizontalScrollBarEnabled(false);

      webView.android
        .getSettings()
        .setJavaScriptEnabled(true);

    }

  }

  sphereLoaded(event: EventData | Event): void {

    const webView =
      (event as EventData).object as WebView;

    if (!webView) return;

    this.sphereWebView = webView;
    if (this.sphereWebView) {

      this.neuralVoice.attach(this.sphereWebView);

    }
    this.updateSphereTheme();

  }

  updateSphereTheme(): void {

    const theme = this.themeService.theme();

    if (this.sphereWebView?.android) {

      this.sphereWebView.android.evaluateJavascript(
        `if (typeof setTheme === 'function') {
          setTheme('${theme}');
        }`,
        null
      );

    }

  }
  // =====================================
  // AURA FINANCE
  // =====================================

  formatMoney(amount: number): string {

    return '$' + amount.toFixed(2);

  }

  toggleBalance(): void {

    this.showBalance.update(value => !value);

  }

  openTransaction(type: TransactionType): void {

    this.transactionType.set(type);

    this.transactionTitle = '';

    this.transactionAmount = '';

    this.transactionCategory.set(
      type === 'income' ? 'Salary' : 'Food'
    );

    this.showTransactionForm.set(true);

  }

  closeTransaction(): void {

    this.showTransactionForm.set(false);

  }

  async saveTransaction(): Promise<void> {

    const amount = Number(
      this.transactionAmount.trim().replace(',', '.')
    );

    if (!this.transactionTitle.trim()) {

      await Dialogs.alert({
        title: 'Missing information',
        message: 'Please enter a transaction name.',
        okButtonText: 'OK'
      });

      return;

    }

    if (!Number.isFinite(amount) || amount < 0.01) {

      await Dialogs.alert({
        title: 'Invalid amount',
        message: 'Please enter a valid amount.',
        okButtonText: 'OK'
      });

      return;

    }

    const success = this.financeService.addTransaction(
      this.transactionTitle,
      amount,
      this.transactionType(),
      this.transactionCategory()
    );

    if (success) {

      this.closeTransaction();

    }

  }

  async removeTransaction(id: string): Promise<void> {

    const confirmed = await Dialogs.confirm({

      title: 'Delete transaction',

      message: 'Do you want to delete this transaction?',

      okButtonText: 'Delete',

      cancelButtonText: 'Cancel'

    });

    if (confirmed) {

      this.financeService.deleteTransaction(id);

    }

  }

  get spendingBreakdown() {

    const categories = this.expenseCategories;

    const total = this.financeService.expenses();

    return categories.map((category, index) => {

      const amount = this.financeService.transactions()
        .filter(t =>
          t.type === 'expense' &&
          t.category === category
        )
        .reduce((sum, t) => sum + t.amount, 0);

      return {

        category: category,

        amount: amount,

        percent: total > 0
          ? amount / total * 100
          : 0,

        color: this.categoryColors[index]

      };

    }).filter(item => item.amount > 0);

  }

  formatDate(date: string): string {

    return new Date(date).toLocaleDateString();

  }
  // =====================================
  // AURA PLANNER
  // =====================================

  get calendarDays() {

    const now = new Date();

    const monday = new Date(now);

    const offset = (now.getDay() + 6) % 7;

    monday.setDate(
      now.getDate() - offset +
      this.calendarOffset() * 7
    );

    const names = [
      'Mon', 'Tue', 'Wed', 'Thu',
      'Fri', 'Sat', 'Sun'
    ];

    return Array.from({ length: 7 }, (_, index) => {

      const date = new Date(monday);

      date.setDate(monday.getDate() + index);

      const key = this.plannerService.getDateKey(date);

      return {
        name: names[index],
        day: date.getDate(),
        date: key,
        hasTasks: this.plannerService.tasks()
          .some(task => task.date === key)
      };

    });

  }

  get calendarMonth(): string {

    const months = [
      'January', 'February', 'March',
      'April', 'May', 'June',
      'July', 'August', 'September',
      'October', 'November', 'December'
    ];

    const date = new Date(
      this.plannerService.selectedDate() + 'T12:00:00'
    );

    return months[date.getMonth()] + ' ' + date.getFullYear();

  }

  changeWeek(direction: number): void {

    this.calendarOffset.update(
      value => value + direction
    );

    this.plannerService.selectDate(
      this.calendarDays[0].date
    );

  }

  selectCalendarDay(date: string): void {

    this.plannerService.selectDate(date);

    this.showTaskForm.set(false);

  }

  goToToday(): void {

    this.calendarOffset.set(0);

    this.plannerService.selectDate(
      this.plannerService.getDateKey(new Date())
    );

    this.showTaskForm.set(false);

  }

  openTaskForm(): void {

    this.taskTitle = '';

    this.taskDescription = '';

    this.taskTime = '09:00';

    this.taskCategory.set('Personal');

    this.taskPriority.set('medium');

    this.showTaskForm.set(true);

  }

  closeTaskForm(): void {

    this.showTaskForm.set(false);

  }

  async saveTask(): Promise<void> {

    const success = this.plannerService.addTask(
      this.taskTitle,
      this.taskDescription,
      this.taskCategory(),
      this.taskPriority(),
      this.plannerService.selectedDate(),
      this.taskTime.trim()
    );

    if (!success) {

      await Dialogs.alert({
        title: 'Invalid information',
        message: 'Enter a task name and a valid time (HH:mm).',
        okButtonText: 'OK'
      });

      return;

    }

    this.closeTaskForm();

  }

  toggleTask(id: string): void {

    this.plannerService.toggleTask(id);

  }

  async removeTask(id: string): Promise<void> {

    const confirmed = await Dialogs.confirm({
      title: 'Delete task',
      message: 'Do you want to delete this task?',
      okButtonText: 'Delete',
      cancelButtonText: 'Cancel'
    });

    if (confirmed) {

      this.plannerService.deleteTask(id);

    }

  }

  getPriorityColor(priority: TaskPriority): string {

    if (priority === 'high') return '#F87171';

    if (priority === 'medium') return '#A78BFA';

    return '#6EE7B7';

  }

  get selectedCompleted(): number {

    return this.plannerService.selectedTasks()
      .filter(task => task.completed).length;

  }
  // =====================================
  // AURA FOCUS
  // =====================================

  async selectFocusMode(mode: FocusMode): Promise<void> {

    if (this.focusService.mode() === mode) return;

    if (this.focusService.running()) {

      const confirmed = await Dialogs.confirm({

        title: 'Change session',

        message: 'Your current session will be stopped.',

        okButtonText: 'Continue',

        cancelButtonText: 'Cancel'

      });

      if (!confirmed) return;

    }

    this.focusService.setMode(mode);

  }

  toggleFocus(): void {

    this.focusService.toggle();

  }

  async resetFocus(): Promise<void> {

    if (this.focusService.running()) {

      const confirmed = await Dialogs.confirm({

        title: 'Reset session',

        message: 'Do you want to restart the timer?',

        okButtonText: 'Reset',

        cancelButtonText: 'Cancel'

      });

      if (!confirmed) return;

    }

    this.focusService.reset();

  }

  async nextFocusMode(): Promise<void> {

    const mode = this.focusService.mode() === 'focus'
      ? 'short'
      : 'focus';

    await this.selectFocusMode(mode);

  }

  get focusStatus(): string {

    if (this.focusService.completed()) {
      return 'Session completed.';
    }

    if (this.focusService.running()) {
      return 'Stay in the moment.';
    }

    return 'Ready when you are.';

  }
  // FOCUS RING

  prepareFocusRing(event: EventData | Event): void {
    const webView = (event as EventData).object as WebView;
    if (!webView?.android) return;

    webView.android.setBackgroundColor(0);
    webView.android.setVerticalScrollBarEnabled(false);
    webView.android.setHorizontalScrollBarEnabled(false);
    webView.android.getSettings().setJavaScriptEnabled(true);
  }

  focusRingLoaded(event: EventData | Event): void {
    const webView = (event as EventData).object as WebView;
    if (!webView) return;

    this.focusWebView = webView;
    this.updateFocusRing(
      this.focusService.progress(),
      this.themeService.theme()
    );
  }

  focusRingUnloaded(): void {
    this.focusWebView = null;
  }

  updateFocusRing(progress: number, theme: string): void {
    if (this.focusWebView?.android) {
      this.focusWebView.android.evaluateJavascript(
        `if (typeof updateRing === 'function') {
          updateRing(${progress}, '${theme}');
        }`,
        null
      );
    }
  }
  // =====================================
  // AURA INTELLIGENCE
  // =====================================
  // =====================================
  // CHAT AUTO SCROLL
  // =====================================

  registerMainScroll(event: EventData): void {

    this.mainScroll = event.object as ScrollView;

  }

  scrollChatToBottom(): void {

    setTimeout(() => {

      if (
        this.activeTab() === 'assistant' &&
        this.mainScroll
      ) {

        this.mainScroll.scrollToVerticalOffset(

          this.mainScroll.scrollableHeight,

          true

        );

      }

    }, 250);

  }
  async sendChat(): Promise<void> {

    const message = this.chatInput.trim();

    if (!message || this.assistantService.thinking()) {
      return;
    }

    this.chatInput = '';

    await this.askAura(message);

  }

  async askAura(question: string): Promise<void> {

    if (!question.trim()) return;

    if (this.assistantService.thinking()) return;

    this.stopVoice();

    this.setSphereMode('thinking');

    try {

      const request =
        this.assistantService.sendMessage(question);

      this.scrollChatToBottom();

      await request;

    } finally {

      this.setSphereMode('idle');

      this.scrollChatToBottom();

    }

  }

  setSphereMode(mode: string): void {

    if (
      this.activeTab() === 'assistant' &&
      this.sphereWebView?.android
    ) {

      this.sphereWebView.android.evaluateJavascript(

        `if (typeof setMode === 'function') {
        setMode(${JSON.stringify(mode)});
      }`,

        null

      );

    }

  }

  // =====================================
  // CLEAR CONVERSATION
  // =====================================
  // CREATE NEW CONVERSATION
  // CONVERSATION SIDE DRAWER
  get filteredConversations() {

    return this.archiveService.search(
      this.archiveSearch()
    );

  }

  updateArchiveSearch(value: string): void {

    this.archiveSearch.set(value);

  }
  private drawerView: View | null = null;

  private drawerClosing = false;

  animateDrawer(event: EventData): void {

    const drawer = event.object as View;

    this.drawerView = drawer;

    drawer.translateX = -400;
    drawer.opacity = 0.75;

    drawer.animate({

      translate: {
        x: 0,
        y: 0
      },

      opacity: 1,

      duration: 260,

      curve: 'easeOut'

    }).catch(() => { });

  }

  openDrawer(): void {

    if (this.voiceFullscreen()) return;

    if (this.drawerClosing) return;

    this.drawerOpen.set(true);

  }

  async closeDrawer(): Promise<void> {

    if (this.drawerClosing) return;

    if (!this.drawerOpen()) return;

    this.drawerClosing = true;

    try {

      if (this.drawerView) {

        await this.drawerView.animate({

          translate: {
            x: -400,
            y: 0
          },

          opacity: 0,

          duration: 220,

          curve: 'easeIn'

        });

      }

    } catch {

      // Close drawer even if animation fails.

    } finally {

      this.drawerOpen.set(false);

      this.drawerView = null;

      this.drawerClosing = false;

    }

  }

  toggleDrawer(): void {

    if (this.voiceFullscreen()) return;

    this.drawerOpen.update(value => !value);

  }
  // REOPEN ARCHIVED CONVERSATION

  openConversation(id: string): void {

    if (this.assistantService.thinking()) return;

    const conversation =
      this.archiveService.getConversation(id);

    if (!conversation) return;

    this.stopLiveVoice();

    this.voiceFullscreen.set(false);

    const currentMessages =
      this.assistantService.messages();

    if (currentMessages.length > 0) {

      this.archiveService.archiveConversation(

        currentMessages.map(message => ({

          id: message.id,

          role: message.role,

          content: message.content,

          date: new Date(message.date).toISOString()

        }))

      );

    }

    this.assistantService.restoreConversation(
      conversation.messages
    );

    this.chatInput = '';

    this.activeTab.set('assistant');

    this.closeDrawer();

  }
  async newConversation(): Promise<void> {

    if (this.assistantService.thinking()) return;

    this.stopLiveVoice();

    this.voiceFullscreen.set(false);

    const messages = this.assistantService.messages();

    if (messages.length > 0) {

      this.archiveService.archiveConversation(

        messages.map(message => ({

          id: message.id,

          role: message.role,

          content: message.content,

          date: new Date(message.date).toISOString()

        }))

      );

    }

    this.assistantService.clearConversation();

    this.chatInput = '';

    this.drawerOpen.set(false);

  }
  async clearChat(): Promise<void> {

    if (this.assistantService.thinking()) return;

    if (this.assistantService.messages().length === 0) {
      return;
    }

    const confirmed = await Dialogs.confirm({

      title: 'New conversation',

      message: 'Do you want to clear your conversation history?',

      okButtonText: 'Clear',

      cancelButtonText: 'Cancel'

    });

    if (confirmed) {

      this.stopVoice();

      this.assistantService.clearConversation();

      this.chatInput = '';

    }

  }

  // =====================================
  // AURA NEURAL VOICE
  // =====================================
  // =====================================
  // AURA MICROPHONE
  // =====================================
  // =====================================
  // AURA FULLSCREEN VOICE
  // =====================================

  async openVoiceMode(): Promise<void> {

    if (this.assistantService.thinking()) return;

    if (this.voiceFullscreen()) return;

    this.silenceRetries = 0;

    this.voiceFullscreen.set(true);

    const session = this.liveSession;

    setTimeout(() => {

      if (
        session !== this.liveSession ||
        !this.voiceFullscreen()
      ) return;

      this.sphereWebView?.android?.evaluateJavascript(
        "window.dispatchEvent(new Event('resize'));",
        null
      );

      if (!this.liveVoiceMode()) {

        void this.toggleLiveVoice();

      }

    }, 350);

  }
  closeVoiceMode(): void {

    this.stopLiveVoice();

    this.voiceFullscreen.set(false);

    this.setSphereMode('idle');

    setTimeout(() => {

      if (this.voiceFullscreen()) return;

      this.sphereWebView?.android?.evaluateJavascript(
        "window.dispatchEvent(new Event('resize'));",
        null
      );

    }, 350);

  }

  get liveVoiceStatus(): string {

    if (this.microphone.listening()) {
      return "I'm listening...";
    }

    if (this.neuralVoice.speaking()) {
      return "I'm speaking...";
    }

    if (
      this.microphone.processing() ||
      this.assistantService.thinking() ||
      this.neuralVoice.loading()
    ) {
      return 'Thinking...';
    }

    return 'Ready when you are';

  }
  async toggleLiveVoice(): Promise<void> {

    if (this.liveVoiceMode()) {

      this.stopLiveVoice();

      return;

    }

    if (this.assistantService.thinking()) return;

    this.liveVoiceMode.set(true);

    await this.startLiveListening();

  }

  async startLiveListening(): Promise<void> {

    if (!this.liveVoiceMode()) return;

    if (!this.voiceFullscreen()) return;

    if (this.activeTab() !== 'assistant') return;

    if (this.microphone.listening()) return;

    if (this.microphone.processing()) return;

    if (this.assistantService.thinking()) return;

    if (this.neuralVoice.loading()) return;

    if (this.neuralVoice.speaking()) return;

    const session = ++this.liveSession;

    this.pendingVoiceId.set('');

    await this.microphone.start(async (text) => {

      if (session !== this.liveSession) return;

      if (!this.liveVoiceMode()) return;

      if (!text.trim()) return;
      this.silenceRetries = 0;
      await this.askAura(text);

      if (session !== this.liveSession) return;

      if (!this.liveVoiceMode()) return;

      if (!this.voiceFullscreen()) return;

      const messages = this.assistantService.messages();

      const lastMessage = messages[messages.length - 1];

      if (lastMessage?.role === 'assistant') {

        this.pendingVoiceId.set(lastMessage.id);

        await this.speakMessage(
          lastMessage.content,
          lastMessage.id
        );

      }

    }, 'fr-CA');

  }

  stopLiveVoice(): void {

    this.liveSession++;

    this.pendingVoiceId.set('');

    this.liveVoiceMode.set(false);

    this.microphone.cancel();

    this.stopVoice();

  }
  async toggleMicrophone(): Promise<void> {

    if (this.microphone.listening()) {

      this.microphone.stop();

      return;

    }

    if (
      this.microphone.processing() ||
      this.assistantService.thinking()
    ) return;

    this.stopVoice();

    await this.microphone.start((text) => {

      this.chatInput = text;

    }, 'fr-CA');

  }

  cancelMicrophone(): void {

    this.microphone.cancel();

  }
  async speakMessage(
    content: string,
    id: string
  ): Promise<void> {

    this.voiceService.stop();

    await this.neuralVoice.speak(
      content,
      id
    );

  }

  stopVoice(): void {

    this.neuralVoice.stop();

    this.voiceService.stop();

    this.setSphereMode('idle');

  }
  copyMessage(content: string, id: string): void {

    try {

      Utils.copyToClipboard(content);

      this.copiedMessage.set(id);

      setTimeout(() => {

        if (this.copiedMessage() === id) {

          this.copiedMessage.set('');

        }

      }, 2000);

    } catch (error) {

      console.log('Copy error:', error);

    }

  }
  formatChatTime(date: string): string {

    const time = new Date(date);

    const hours = String(
      time.getHours()
    ).padStart(2, '0');

    const minutes = String(
      time.getMinutes()
    ).padStart(2, '0');

    return hours + ':' + minutes;

  }
  // =====================================
  // SMART MESSAGE FORMATTING
  // =====================================

  parseMessage(content: string): {

    type: 'text' | 'code';
    content: string;
    language: string;

  }[] {

    const blocks: {

      type: 'text' | 'code';
      content: string;
      language: string;

    }[] = [];

    const regex = /```([^\n`]*)\n([\s\S]*?)```/g;

    let lastIndex = 0;

    let match: RegExpExecArray | null;

    while ((match = regex.exec(content)) !== null) {

      const before = content
        .slice(lastIndex, match.index)
        .trim();

      if (before) {

        blocks.push({

          type: 'text',
          content: before,
          language: ''

        });

      }

      blocks.push({

        type: 'code',

        language: match[1].trim() || 'code',

        content: match[2].replace(/\n$/, '')

      });

      lastIndex = regex.lastIndex;

    }

    const remaining = content
      .slice(lastIndex)
      .trim();

    if (remaining) {

      blocks.push({

        type: 'text',

        content: remaining,

        language: ''

      });

    }

    return blocks;

  }
  // ORB ANIMATION

  animateOrb(event: EventData | Event): void {

    const orb =
      (event as EventData).object as View;

    if (!orb) return;

    orb.opacity = 0;

    orb.scaleX = 0.90;

    orb.scaleY = 0.90;

    orb.animate({

      opacity: 1,

      scale: {
        x: 1,
        y: 1
      },

      duration: 650,

      curve: 'easeOut'

    }).catch(() => { });

  }

  // PAGE ANIMATION

  animateContent(event: EventData | Event): void {

    const content =
      (event as EventData).object as View;

    if (!content) return;

    content.opacity = 0;
    content.translateY = 12;
    content.scaleX = 0.985;
    content.scaleY = 0.985;

    content.animate({

      opacity: 1,

      translate: {
        x: 0,
        y: 0
      },

      scale: {
        x: 1,
        y: 1
      },

      duration: 280,

      curve: 'easeOut'

    }).catch(() => {

      content.opacity = 1;
      content.translateY = 0;
      content.scaleX = 1;
      content.scaleY = 1;

    });

  }
  animateMessage(event: EventData | Event): void {

    const message =
      (event as EventData).object as View;

    if (!message) return;

    message.opacity = 0;

    message.translateY = 8;

    message.animate({

      opacity: 1,

      translate: {
        x: 0,
        y: 0
      },

      duration: 230,

      curve: 'easeOut'

    }).catch(() => {

      message.opacity = 1;
      message.translateY = 0;

    });

  }
  // =====================================
  // PRIVACY & SECURITY
  // =====================================

  toggleSmartMemory(): void {

    this.memoryService.toggleMemory();

  }

  async clearSavedMemories(): Promise<void> {

    if (this.assistantService.thinking()) return;

    const confirmed = await Dialogs.confirm({

      title: 'Clear saved memories',

      message: 'All saved personal memories will be permanently removed from this device.',

      okButtonText: 'Delete',

      cancelButtonText: 'Cancel'

    });

    if (!confirmed) return;

    if (this.assistantService.thinking()) return;

    this.memoryService.clearMemory();

  }

  async clearAllConversations(): Promise<void> {

    if (this.assistantService.thinking()) return;

    const confirmed = await Dialogs.confirm({

      title: 'Clear conversation history',

      message: 'All current and archived conversations will be permanently removed from this device.',

      okButtonText: 'Delete all',

      cancelButtonText: 'Cancel'

    });

    if (!confirmed) return;

    if (this.assistantService.thinking()) return;

    this.stopLiveVoice();

    this.voiceFullscreen.set(false);

    this.assistantService.clearConversation();

    this.archiveService.clearArchive();

    this.chatInput = '';

    this.drawerOpen.set(false);

  }
}