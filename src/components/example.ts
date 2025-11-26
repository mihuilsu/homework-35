/**
 * Example TypeScript component demonstrating class usage
 */
export class ExampleComponent {
  private message: string;
  private timestamp: Date;

  constructor(message: string) {
    this.message = message;
    this.timestamp = new Date();
  }

  /**
   * Renders the component as HTML string
   */
  public render(): string {
    return `
      <div class="example-component">
        <h2>${this.message}</h2>
        <p class="timestamp">Created at: ${this.formatTimestamp()}</p>
        <div class="status">
          <span class="badge badge-success">Active</span>
          <span class="badge badge-info">TypeScript</span>
        </div>
      </div>
    `;
  }

  /**
   * Formats the timestamp in a readable format
   */
  private formatTimestamp(): string {
    return this.timestamp.toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  }

  /**
   * Gets the message
   */
  public getMessage(): string {
    return this.message;
  }

  /**
   * Updates the message
   */
  public setMessage(newMessage: string): void {
    this.message = newMessage;
  }
}
