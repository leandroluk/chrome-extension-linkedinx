export abstract class NavigatorPort {
  abstract openTab(url: string): Promise<number>
  abstract closeTab(tabId: number): Promise<void>
  abstract sendMessageToTab<TMessage>(tabId: number, message: TMessage): Promise<void>
}